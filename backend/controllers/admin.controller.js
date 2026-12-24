const Event = require("../models/event.model");
const Registration = require("../models/registration.model");

const getStats = async (req, res) => {
  const [totalEvents, activeEvents, cancelledEvents, totalRegistrations] = await Promise.all([
    Event.countDocuments(),
    Event.countDocuments({ status: "active" }),
    Event.countDocuments({ status: "cancelled" }),
    Registration.countDocuments(),
  ]);

  res.json({ totalEvents, activeEvents, cancelledEvents, totalRegistrations });
};

module.exports = { getStats };