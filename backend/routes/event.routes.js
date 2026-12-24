const express = require("express");
const mongoose = require("mongoose");
const {createEvent, getEvents, getEventById, updateEvent, cancelEvent} = require("../controllers/event.controller")
const {protect, allowRoles} = require("../middleware/auth.middleware")
const { register, cancel, getEventRegistrations } = require("../controllers/registration.controller");

const router = express.Router();

router.use(protect);

router.param("id",(req,res,next,id)=>{
    if(!mongoose.isValidObjectId(id)){
        return res.status(404).json({message: "Event not found"});
    }
    next();
})

router.get("/",getEvents);
router.get("/:id",getEventById);
router.post("/",allowRoles("admin"), createEvent);
router.put("/:id", allowRoles("admin"), updateEvent);
router.delete("/:id", allowRoles("admin"), cancelEvent);
router.post("/:id/register", allowRoles("user"), register);
router.delete("/:id/register", allowRoles("user"), cancel);
router.get("/:id/registrations", allowRoles("admin"), getEventRegistrations);

module.exports = router;