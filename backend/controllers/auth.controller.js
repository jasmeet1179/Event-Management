const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isText = (value) => typeof value === "string" && value.trim() !== "";

const createToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" })

const formatUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
});

const register = async (req, res) => {
    const { name, email, password, role = "user" } = req.body || {};

    if (!isText(name) || !isText(email) || !isText(password)) {
        return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (!EMAIL_REGEX.test(email.trim())) {
        return res.status(400).json({ message: "Enter a valid email" });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    if (!["user", "admin"].includes(role)) {
        return res.status(400).json({ message: "Role must be user or admin" });
    }

    const cleanEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: cleanEmail })) {
        return res.status(409).json({ message: "Email is already registered" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: cleanEmail, password: hashPassword, role });

    res.status(201).json({ token: createToken(user), user: formatUser(user) });
};

const login = async (req, res) => {
    const { email, password } = req.body || {};

    if (!isText(email) || !isText(password)) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    const isMatch = user && (await bcrypt.compare(password, user.password));
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ token: createToken(user), user: formatUser(user)});

};

module.exports = {register, login};