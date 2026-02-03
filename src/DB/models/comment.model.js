import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import User from "./user.model.js";
import Post from "./post.model.js";

class Comment extends Model {}

Comment.init(
    {
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: "Comment",
        timestamps: true,
    },
);

Comment.belongsTo(User, {
    foreignKey: "userId",
    onDelete: "NO ACTION",
    onUpdate: "CASCADE",
});

Comment.belongsTo(Post, {
    foreignKey: "postId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

export default Comment;
