const jwt  = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "sewaam_secret_key";

const protect = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer "))
        return res.status(401).json({ success: false, message: "Not authorised. No token." });

    try {
        const decoded = jwt.verify(auth.split(" ")[1], JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch {
        res.status(401).json({ success: false, message: "Token invalid or expired." });
    }
};

// Verifies an admin JWT issued by adminLogin / adminVerifyOtp.
const protectAdmin = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer "))
        return res.status(401).json({ success: false, message: "Not authorised. No admin token." });

    try {
        const decoded = jwt.verify(auth.split(" ")[1], JWT_SECRET);
        if (!decoded.admin)
            return res.status(403).json({ success: false, message: "Admin access required." });
        req.admin = { id: decoded.id, role: decoded.role, email: decoded.email };
        next();
    } catch {
        res.status(401).json({ success: false, message: "Token invalid or expired." });
    }
};

// Allows only Super Admin through (must run after protectAdmin).
const requireSuperAdmin = (req, res, next) => {
    if (!req.admin || req.admin.role !== "super_admin")
        return res.status(403).json({ success: false, message: "Super Admin access required." });
    next();
};

// Uploads are an admin-only action.
const protectUpload = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer "))
        return res.status(401).json({ success: false, message: "Not authorised. Admin token required for uploads." });
    try {
        const decoded = jwt.verify(auth.split(" ")[1], JWT_SECRET);
        if (!decoded.admin)
            return res.status(403).json({ success: false, message: "Admin access required." });
        req.admin = { id: decoded.id, role: decoded.role, email: decoded.email };
        next();
    } catch {
        res.status(401).json({ success: false, message: "Token invalid or expired." });
    }
};

module.exports = { protect, protectAdmin, requireSuperAdmin, protectUpload };
