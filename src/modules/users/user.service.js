import User from "../../DB/models/user.model.js";

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.build({ name, email, password });
        await user.save();
        res.status(200).json({
            message: "user added successfully",
            user,
        });
    } catch (err) {
        res.status(404).json({
            message: err.message,
        });
    }
};
export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        return res.status(200).json({ success: true, data: users });
    } catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};

export const createOrUpdateUsingPK = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, email, role } = req.body;
        const [instance, created] = await User.upsert(
            { id, name, email, role },
            {
                validate: false,
            },
        );
        if (created) return res.status(200).json({ created, data: instance });
        return res.status(200).json({ updated: true, data: instance });
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};
export const findByEmail = async (req, res) => {
    try {
        const email = req.query.email;
        if (!email) {
            return res
                .status(400)
                .json({ message: "Email query parameter is required" });
        }
        const user = await User.findOne({
            attributes: { exclude: ["password"] },
            where: {
                email: email,
            },
        });
        if (user) {
            return res.status(200).json({ message: "found", data: user });
        }
        return res.status(404).json({ message: "not found" });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};
export const findbyPKandExcludeRole = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByPk(id, {
            atrributes: { exclude: ["role"] },
        });
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};
