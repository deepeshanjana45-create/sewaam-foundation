const express = require("express");
const router = express.Router();
const {
    getBlogs,
    getBlogByIdOrSlug,
    createBlog,
    updateBlog,
    deleteBlog,
} = require("../controllers/blogController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/", getBlogs);
router.get("/:id", getBlogByIdOrSlug);
router.post("/", protectAdmin, createBlog);
router.put("/:id", protectAdmin, updateBlog);
router.delete("/:id", protectAdmin, deleteBlog);

module.exports = router;

