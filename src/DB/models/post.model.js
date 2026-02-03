import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connectionDB.js";
import User from "./user.model.js";

class Post extends Model {}

Post.init(
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: "Post",
        timestamps: true,
    },
);

Post.belongsTo(User, {
    foreignKey: "userId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

export default Post;
