import Comment from "../../DB/models/comment.model.js";
import User from "../../DB/models/user.model.js";
import Post from "../../DB/models/post.model.js";
import { Op } from "sequelize";

// 1. Create bulk comments
export const createBulkComments = async (req, res) => {
    try {
        const comments = req.body; // Array of comments [{content, userId, postId}, ...]

        if (!Array.isArray(comments) || comments.length === 0) {
            return res
                .status(400)
                .json({ message: "Please provide an array of comments" });
        }

        const createdComments = await Comment.bulkCreate(comments);

        res.status(201).json({
            message: "Comments created successfully",
            data: createdComments,
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

// 2. Update comment content (owner only)
export const updateComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { userId, content } = req.body;

        if (!commentId) {
            return res.status(400).json({ message: "Comment ID is required" });
        }

        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        // Check if the user is the owner of the comment
        if (comment.userId !== userId) {
            return res.status(403).json({
                message: "You are not authorized to update this comment",
            });
        }

        comment.content = content;
        await comment.save();

        res.status(200).json({
            message: "Comment updated successfully",
            data: comment,
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

// 3. Find or create comment
export const findOrCreateComment = async (req, res) => {
    try {
        const { postId, userId, content } = req.body;

        if (!postId || !userId || !content) {
            return res
                .status(400)
                .json({ message: "postId, userId, and content are required" });
        }

        const [comment, created] = await Comment.findOrCreate({
            where: { postId, userId, content },
            defaults: { postId, userId, content },
        });

        res.status(created ? 201 : 200).json({
            message: created ? "Comment created" : "Comment found",
            created,
            data: comment,
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

// 4. Search comments by word (find and count)
export const searchComments = async (req, res) => {
    try {
        const { word } = req.query;

        if (!word) {
            return res.status(400).json({ message: "Search word is required" });
        }

        const { count, rows: comments } = await Comment.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${word}%`,
                },
            },
        });

        res.status(200).json({
            success: true,
            count,
            data: comments,
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};

// 5. Get 3 most recent comments for a post
export const getNewestComments = async (req, res) => {
    try {
        const { postId } = req.params;

        if (!postId) {
            return res.status(400).json({ message: "Post ID is required" });
        }

        const comments = await Comment.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3,
        });

        res.status(200).json({
            success: true,
            data: comments,
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};

// 6. Get comment by PK with User and Post info
export const getCommentById = async (req, res) => {
    try {
        const { commentId } = req.params;

        if (!commentId) {
            return res.status(400).json({ message: "Comment ID is required" });
        }

        const comment = await Comment.findByPk(commentId, {
            include: [
                {
                    model: User,
                    attributes: ["id", "name", "email"],
                },
                {
                    model: Post,
                    attributes: ["id", "title", "content"],
                },
            ],
        });

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.status(200).json({
            success: true,
            data: comment,
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};
