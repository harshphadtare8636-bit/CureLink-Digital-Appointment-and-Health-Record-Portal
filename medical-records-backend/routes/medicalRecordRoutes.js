
const express = require("express");

const {
  createRecord,
  getMyHistory,
  getRecordById,
} = require("../controllers/medicalRecordController");

const {
  verifyToken,
  requireRole,
} = require("../middleware/auth");

const router = express.Router();

router.use(verifyToken);

router.post("/", requireRole("doctor"), createRecord);

router.get("/me", getMyHistory);

router.get("/:id", getRecordById);

module.exports = router;
