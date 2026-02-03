import { Router } from "express";
import {
    createBulkComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentById,
} from "./comment.service.js";

const commentRouter = Router();

// 1. Create bulk comments
commentRouter.post("/", createBulkComments);

// 2. Update comment content (owner only)
commentRouter.patch("/:commentId", updateComment);

// 3. Find or create comment
commentRouter.post("/find-or-create", findOrCreateComment);

// 4. Search comments by word
commentRouter.get("/search", searchComments);

// 5. Get 3 most recent comments for a post
commentRouter.get("/newest/:postId", getNewestComments);

// 6. Get comment by PK with User and Post info
commentRouter.get("/:commentId", getCommentById);

export default commentRouter;
