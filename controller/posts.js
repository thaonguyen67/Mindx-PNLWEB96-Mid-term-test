import PostsModel from '../model/posts.js';

const postsController = {
    createPost: async (req, res) => {
        try {
            const userId = req.user._id;
            const { content } = req.body;

            if (!userId) throw new Error("userId is required!");
            if (!content) throw new Error("content is required!");

            
            const createdAt = new Date();
            const updatedAt = new Date();
            const createPost = await PostsModel.create({ userId, content, createdAt, updatedAt });

            res.status(200).json({
                message: "Create Post Successfully",
                data: createPost,
            });
        } catch (error) {
            res.status(400).json({
                message: error.message,
                data: null,
            });
        }
    },

    updatePost: async (req, res) => {
        try {
            const id = req.params.id;
            const { content } = req.body;

            if (!id) throw new Error("id is required!");
            if (!content) throw new Error("content is required!");
            
            const updatedAt = new Date();
            const updatePost = await PostsModel.updateOne({ _id: id }, { content, updatedAt });

            res.status(200).json({
                message: "Update Post Successfully",
                data: updatePost,
            });
        } catch (error) {
            res.status(400).json({
                message: error.message,
                data: null,
            });
        }
        }
    }

export default postsController;