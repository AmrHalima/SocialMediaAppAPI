import { Router } from "express";
import {
    createPost,
    deletePost,
    getPostsWithDetails,
    getPostsWithCommentCount,
} from "./post.service.js";

const postRouter = Router();

postRouter.post("/", createPost);

postRouter.delete("/:postId", deletePost);

postRouter.get("/details", getPostsWithDetails);

postRouter.get("/comment-count", getPostsWithCommentCount);

export default postRouter;
