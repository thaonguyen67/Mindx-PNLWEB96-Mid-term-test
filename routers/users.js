import express from 'express';
import usersController from '../controller/users.js';

const router = express.Router();

router.post('/register', usersController.createUser);

router.post('/login', usersController.loginUser);

export default router;