const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

const protect = async (req, res, next) => {
    const [type, token] = (req.headers.authorization || "").split(" ");
    if (type !== "Bearer" || !token) {
        return res.status(401).json({ message: "Please log in" });
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }
    catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(payload.id);
    if (!user) return res.status(401).json({ message: "User no longer exists" });

    req.user = user;
    next();
};

const allowRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "You are not allowed to do this" });
    }
    next();
};

module.exports = { protect, allowRoles };