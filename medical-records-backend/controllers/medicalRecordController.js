
const mongoose = require("mongoose");
const MedicalRecord = require("../models/MedicalRecord");

// Create a new medical record
async function createRecord(req, res, next) {
  try {
    const {
      patientId,
      appointmentId,
      diagnosis,
      prescription,
      notes,
      consultationDate,
    } = req.body;

    if (!mongoose.isValidObjectId(patientId)) {
      return res.status(400).json({
        message: "Invalid patient ID",
      });
    }

    if (
      appointmentId &&
      !mongoose.isValidObjectId(appointmentId)
    ) {
      return res.status(400).json({
        message: "Invalid appointment ID",
      });
    }

    if (
      typeof diagnosis !== "string" ||
      !diagnosis.trim() ||
      diagnosis.length > 3000
    ) {
      return res.status(400).json({
        message: "A valid diagnosis is required",
      });
    }

    if (
      consultationDate &&
      Number.isNaN(Date.parse(consultationDate))
    ) {
      return res.status(400).json({
        message: "Invalid consultation date",
      });
    }

    const record = await MedicalRecord.create({
      patientId,
      doctorId: req.user.id,
      appointmentId: appointmentId || null,
      diagnosis: diagnosis.trim(),
      prescription: prescription || [],
      notes,
      consultationDate: consultationDate || new Date(),
    });

    return res.status(201).json({ record });
  } catch (error) {
    next(error);
  }
}

// Get the logged-in user's medical history
async function getMyHistory(req, res, next) {
  try {
    const page = Number.parseInt(req.query.page || "1", 10);
    const limit = Number.parseInt(req.query.limit || "10", 10);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 50
    ) {
      return res.status(400).json({
        message: "Invalid pagination values",
      });
    }

    const filter =
      req.user.role === "patient"
        ? { patientId: req.user.id }
        : { doctorId: req.user.id };

    const [records, total] = await Promise.all([
      MedicalRecord.find(filter)
        .sort({ consultationDate: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      MedicalRecord.countDocuments(filter),
    ]);

    return res.json({
      records,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
}

// Get one record, limited to the logged-in user's records
async function getRecordById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid record ID",
      });
    }

    const filter = {
      _id: req.params.id,
      ...(req.user.role === "patient"
        ? { patientId: req.user.id }
        : { doctorId: req.user.id }),
    };

    const record = await MedicalRecord.findOne(filter).lean();

    if (!record) {
      return res.status(404).json({
        message: "Medical record not found",
      });
    }

    return res.json({ record });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createRecord,
  getMyHistory,
  getRecordById,
};
