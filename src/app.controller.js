import express from "express";
import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";
import { checkConnectonAndSync } from "./DB/connectionDB.js";

const app = express();
const PORT = 3000;

export const bootstrap = () => {
    app.use(express.json());
    app.get("/", (req, res) => {
        return res.status(200).json({ message: "welcome to my server" });
    });
    checkConnectonAndSync();
    app.use("/users", userRouter);
    app.use("/posts", postRouter);
    app.use("/comments", commentRouter);

    app.use("{/*dumy}", (req, res) => {
        return res
            .status(404)
            .json({ message: `${req.originalUrl} not found` });
    });

    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`);
    });
};
