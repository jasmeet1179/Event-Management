const Event = require("../models/event.model");
const Registration = require("../models/registration.model");

const validateEvent = (body) => {
    const { title, description, date, location, totalSeats } = body || {};
    const textFields  = { title, description, location };

    for (const [field, value] of Object.entries(textFields)) {
        if (typeof value !== "string" || value.trim() === "") {
            return { error: `Event ${field} is required` };
        }
    }

    const eventDate = new Date(date);
    if (typeof date !== "string" || Number.isNaN(eventDate.getTime())) {
        return { error: "Enter a valid event date" };
    }
    if (eventDate <= new Date()) {
        return { error: "Event date must be in the future" };
    }
    if (!Number.isInteger(totalSeats) || totalSeats < 1) {
        return { error: "Total seats must be a whole number greater than zero" };
    }

    return { data: { title, description, date: eventDate, location, totalSeats } };
};

const formatEvent = (event) => ({
    id: event._id,
    title: event.title,
    description: event.description,
    date: event.date,
    location: event.location,
    totalSeats: event.totalSeats,
    registeredSeats: event.registeredSeats,
    availableSeats: event.totalSeats - event.registeredSeats,
    status: event.status,
});

const createEvent = async (req, res) => {
    const { error, data } = validateEvent(req.body);
    if (error) return res.status(400).json({ message: error });

    const event = await Event.create({ ...data, createdBy: req.user._id });
    res.status(201).json({ event: formatEvent(event) });

}

const SORT_FIELDS = { date: "date", name: "title", seats: "availableSeats" };

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildEventFilter = (query, role) => {
  const { search, time, availability, status } = query;
  const filter = {};

  if (role !== "admin") filter.status = "active";
  else if (["active", "cancelled"].includes(status)) filter.status = status;

  if (typeof search === "string" && search.trim()) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
  }

  if (time === "upcoming") filter.date = { $gt: new Date() };
  if (time === "past") filter.date = { $lte: new Date() };

  if (availability === "available") filter.$expr = { $lt: ["$registeredSeats", "$totalSeats"] };
  if (availability === "full") filter.$expr = { $gte: ["$registeredSeats", "$totalSeats"] };

  return filter;
};

const getEvents = async (req, res) => {
  const filter = buildEventFilter(req.query, req.user.role);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 9, 1), 50);
  const sortField = SORT_FIELDS[req.query.sort] || "date";
  const sortOrder = req.query.order === "desc" ? -1 : 1;

  const [events, total] = await Promise.all([
    Event.aggregate([
      { $match: filter },
      { $addFields: { availableSeats: { $subtract: ["$totalSeats", "$registeredSeats"] } } },
      { $sort: { [sortField]: sortOrder, _id: 1 } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
    ]).collation({ locale: "en" }),
    Event.countDocuments(filter),
  ]);

  const myEventIds = await Registration.distinct("event", {
    user: req.user._id,
    event: { $in: events.map((event) => event._id) },
  });
  const registeredIds = new Set(myEventIds.map(String));

  res.json({
    events: events.map((event) => ({
      ...formatEvent(event),
      isRegistered: registeredIds.has(String(event._id)),
    })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
};

const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  const registration = await Registration.exists({ user: req.user._id, event: event._id });
  res.json({ event: { ...formatEvent(event), isRegistered: Boolean(registration) } });
};

const updateEvent = async (req, res) => {
    const { error, data } = validateEvent(req.body);
    if (error) return res.status(400).json({ message: error });

    const event = await Event.findOneAndUpdate(
        {
            _id: req.params.id,
            status: "active",
            date: { $gt: new Date() },
            registeredSeats: { $lte: data.totalSeats },
        },
        data,
        { returnDocument: "after", runValidators: true }
    );
    if (event) return res.json({ event: formatEvent(event) });

    const current = await Event.findById(req.params.id);
    if (!current) return res.status(404).json({ message: "Event not found" });
    if (current.status === "cancelled") {
        return res.status(409).json({ message: "A cancelled event cannot be edited" });
    }
    if (current.date <= new Date()) {
        return res.status(409).json({ message: "An event that has started cannot be edited" });
    }
    res.status(409).json({
        message: `Total seats cannot be less than the ${current.registeredSeats} registered users`,
    });
};

const cancelEvent = async (req, res) => {
    const event = await Event.findOneAndUpdate(
        { _id: req.params.id, status: "active" },
        { status: "cancelled" },
        { returnDocument: "after" }
    );
    if (event) return res.json({ message: "Event cancelled", event: formatEvent(event) });

    const exists = await Event.exists({ _id: req.params.id });
    if (!exists) return res.status(404).json({ message: "Event not found" });
    res.status(409).json({ message: "Event is already cancelled" });
}

module.exports = { createEvent, getEvents, getEventById, updateEvent, cancelEvent, formatEvent };