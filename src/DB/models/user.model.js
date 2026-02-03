import { DataTypes } from "sequelize";
import { sequelize } from "../connectionDB.js";

const User = sequelize.define(
    "User",
    {
        name: { type: DataTypes.STRING, allowNull: false },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: { msg: "email already exists" },
            validate: {
                isEmail: true,
            },
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value) {
                    if (value.length <= 6)
                        throw new Error(
                            "password length must be greater than 6 characters",
                        );
                },
            },
        },

        role: {
            type: DataTypes.ENUM("admin", "user"),
            defaultValue: "user",
        },
    },
    {
        timestamps: true,
        hooks: {
            beforeCreate: (user, options) => {
                if (user.name.length < 3) {
                    throw new Error(
                        "your name length should be greater than 3",
                    );
                }
            },
        },
    },
);
export default User;
