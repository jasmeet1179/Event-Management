const express = require("express");
const { getStats } = require("../controllers/admin.controller");
const { protect, allowRoles } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/stats", protect, allowRoles("admin"), getStats);

module.exports = router;