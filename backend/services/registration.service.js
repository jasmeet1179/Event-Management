const Event = require("../models/event.model")
const Registration = require("../models/registration.model")

const createError = (status, message) => Object.assign(new Error(message), { status });

const releaseSeat = (eventId) => Event.updateOne({ _id: eventId, registeredSeats: { $gt: 0 } }, { $inc: { registeredSeats: -1 } });

const checkEventIsOpen = (event) => {
    if (!event) throw createError(404, "Event not found");
    if (event.status === "cancelled") throw createError(409, "This event has been cancelled");
    if (event.date <= new Date()) throw createError(409, "This event has already started");
};

const registerForEvent = async (userId, eventId) => {
    if (await Registration.exists({ user: userId, event: eventId })) {
        throw createError(409, "You are already registered for this event");
    }

    const event = await Event.findOneAndUpdate(
        {
            _id: eventId,
            status: "active",
            date: { $gt: new Date() },
            $expr: { $lt: ["$registeredSeats", "$totalSeats"] },
        },
        { $inc: { registeredSeats: 1 } },
        { returnDocument: "after" }
    );

    if (!event) {
        checkEventIsOpen(await Event.findById(eventId));
        throw createError(409, "This event is full");
    }

    try {
        await Registration.create({ user: userId, event: eventId });
    } catch (err) {
        await releaseSeat(eventId);
        if (err.code === 11000) {
            throw createError(409, "You are already registered for this event");
        }
        throw err;
    }

    return event;

}

const cancelRegistration = async (userId, eventId) => {
    checkEventIsOpen(await Event.findById(eventId));

    const registration = await Registration.findOneAndDelete({ user: userId, event: eventId });
    if (!registration) throw createError(404, "You are not registered for this event");

    await releaseSeat(eventId);
};

module.exports = { registerForEvent, cancelRegistration };