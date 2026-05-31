import UsersModel from '../model/users.js';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

const usersController = {
    createUser: async (req, res) => { try {
        const { userName, email, password } = req.body;
  
        if (!userName) throw new Error("userName is required!");
        if (!email) throw new Error("email is required!");
        if (!password) throw new Error("password is required!");
  
        // check existing user
        const dataUser = await UsersModel.findOne({ email });
  
        if (dataUser) throw new Error("Email already exists!");
  
        // create user

        const saltRounds = 10;

        const salt = bcrypt.genSaltSync(saltRounds);
        const hash = bcrypt.hashSync(password, salt);
  
        const createUser = await UsersModel.create({
          userName,
          email,
          password: hash,
          salt,
        });
  
        res.status(200).json({
            userName: createUser.userName,
            email: createUser.email,
            _id: createUser._id,
            message: "Create User Successfully",
        });
    } catch (error) {
        res.status(400).json({
            message: error.message,
            data: null,
        });
    }
    },

    loginUser: async (req, res) => {
        try {
          const { email, password } = req.body;
    
          if (!email || !password)
            throw new Error("Email and password are required!");
    
          const findUser = await UsersModel.findOne({ email });
    
          if (!findUser) throw new Error("Email or password is incorrect!");
    
          const hashingPasswordLogin = bcrypt.hashSync(password, findUser.salt);
    
          if (hashingPasswordLogin !== findUser.password)
            throw new Error("Email or password is incorrect!");
    
          const apiKey = `mern-$${findUser._id}$-$${findUser.email}$-$${uuidv4()}$`;

          await UsersModel.updateOne({ _id: findUser._id }, { apiKey });

          res.status(200).send({
            message: "Login successfully!",
           email: findUser.email,
           userName: findUser.userName,
           _id: findUser._id,
            apiKey,
          });
        } catch (error) {
          res.status(401).send({
            message: error.message,
            data: null
          });
        }
      },
};

export default usersController;