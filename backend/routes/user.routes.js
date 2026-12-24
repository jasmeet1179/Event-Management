const express = require("express");
const { getMyEvents } = require("../controllers/registration.controller");
const { protect, allowRoles } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/me/events", protect, allowRoles("user"), getMyEvents);

module.exports = router;