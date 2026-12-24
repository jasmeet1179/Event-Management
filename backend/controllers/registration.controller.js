const Event = require("../models/event.model");
const Registration = require("../models/registration.model");
const { formatEvent } = require("./event.controller");
const registrationService = require("../services/registration.service");

const register = async (req, res) => {
    const event = await registrationService.registerForEvent(req.user._id, req.params.id);
    res.status(201).json({ message: "Registered successfully", event: formatEvent(event) });
};

const cancel = async (req, res) => {
    await registrationService.cancelRegistration(req.user._id, req.params.id);
    res.json({ message: "Registration cancelled" });
};

const getEventRegistrations = async (req, res) => {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const registrations = await Registration.find({ event: event._id })
        .populate("user", "name email")
        .sort({ createdAt: 1 });

    res.json({
        event: formatEvent(event),
        registrations: registrations.map((registration) => ({
            id: registration._id,
            name: registration.user?.name,
            email: registration.user?.email,
            registeredAt: registration.createdAt,
        })),
    });
};

const getMyEvents = async (req, res) => {
  const registrations = await Registration.find({ user: req.user._id })
    .populate("event")
    .sort({ createdAt: -1 });

  res.json({
    events: registrations
      .filter((registration) => registration.event)
      .map((registration) => ({
        ...formatEvent(registration.event),
        registeredAt: registration.createdAt,
      })),
  });
};

module.exports = { register, cancel, getEventRegistrations, getMyEvents };