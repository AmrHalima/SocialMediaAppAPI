import User from "../DB/models/user.model.js";

export const emailExists = async (req, res, next) => {
    try {
        const email = req.body.email;
        const user = await User.findOne({
            where:{
                email:email
            }
        });
        if(user){
            return res.status(409).json({message:"email already exists"});
        }
       next();
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};
