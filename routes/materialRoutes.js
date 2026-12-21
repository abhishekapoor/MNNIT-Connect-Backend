const express = require("express");
const router = express.Router();
const {
  verifyToken,
  isAdmin
} = require("../middleware/authMiddleware");
const {
  upsertSemesterResource,
  getAllSemesterResources,
  getMySemesterResource
} = require("../controllers/materialController");

router.get("/semester-resources", verifyToken, isAdmin, getAllSemesterResources);
router.post("/semester-resource", verifyToken, isAdmin, upsertSemesterResource);
router.get("/study-material", verifyToken, getMySemesterResource);

module.exports = router;