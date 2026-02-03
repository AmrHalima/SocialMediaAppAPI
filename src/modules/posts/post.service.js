import Post from "../../DB/models/post.model.js";
import User from "../../DB/models/user.model.js";
import Comment from "../../DB/models/comment.model.js";

// Setup associations (to avoid circular dependency in models)
Post.hasMany(Comment, {
    foreignKey: "postId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

export const createPost = async (req, res) => {
    try {
        const { title, content } = req.body;
        const userId = req.body.userId;

        if (!title || !content) {
            return res
                .status(400)
                .json({ message: "Title and content are required" });
        }

        const post = new Post({ title, content, UserId: userId });
        await post.save();

        res.status(201).json({
            message: "Post created successfully",
            data: post,
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const userId = req.body.userId;

        if (!postId) {
            return res.status(400).json({ message: "Post ID is required" });
        }

        const post = await Post.findByPk(postId);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if (post.UserId !== userId) {
            return res.status(403).json({
                message: "You are not authorized to delete this post",
            });
        }

        await post.destroy();

        res.status(200).json({
            message: "Post deleted successfully",
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

export const getPostsWithDetails = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: User,
                    attributes: ["id", "name"],
                },
                {
                    model: Comment,
                    attributes: ["id", "content"],
                },
            ],
        });

        res.status(200).json({
            success: true,
            data: posts,
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};

export const getPostsWithCommentCount = async (req, res) => {
    try {
        const { count, rows: posts } = await Post.findAndCountAll({
            include: [
                {
                    model: Comment,
                    attributes: ["id"],
                },
            ],
        });

        const result = posts.map((post) => ({
            id: post.id,
            title: post.title,
            content: post.content,
            commentCount: post.Comments?.length || 0,
        }));

        res.status(200).json({
            success: true,
            totalPosts: count,
            data: result,
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};
