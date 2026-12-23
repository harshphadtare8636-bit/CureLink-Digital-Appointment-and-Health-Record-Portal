
const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
  {
    medicine: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    dosage: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    instructions: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { _id: false }
);

const medicalRecordSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    diagnosis: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    prescription: {
      type: [prescriptionSchema],
      default: [],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
    },
    consultationDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

medicalRecordSchema.index({ patientId: 1, consultationDate: -1 });
medicalRecordSchema.index({ doctorId: 1, consultationDate: -1 });

module.exports = mongoose.model("MedicalRecord", medicalRecordSchema);
