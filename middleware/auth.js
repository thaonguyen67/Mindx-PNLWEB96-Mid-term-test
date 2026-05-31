import UsersModel from '../model/users.js';

const authMiddleware = async (req, res, next) => {
    const apiKey = req.query.apiKey;
    
    try {
    if (!apiKey) throw new Error("Api key is required!");

    const findUser = await UsersModel.findOne({ apiKey });
    if (!findUser) throw new Error("Api key is incorrect!");

    req.user = findUser;
    next();
} catch (error) {
    res.status(400).json({
        message: error.message,
        data: null,
        success: false,
    });
}
};

export default authMiddleware;