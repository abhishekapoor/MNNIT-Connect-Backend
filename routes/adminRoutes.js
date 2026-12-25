const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const adminCtrl = require("../controllers/adminController");

router.use(verifyToken, isAdmin);

router.get("/users", adminCtrl.getAllUsers);

module.exports = router;
