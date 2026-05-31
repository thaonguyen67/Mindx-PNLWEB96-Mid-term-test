import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import usersRouter from './routers/users.js';
import postsRouter from './routers/posts.js';

if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Copy .env.example to .env and add your connection string.');
}

mongoose.connect(process.env.MONGODB_URI);
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.use('/users', usersRouter);
app.use('/posts', postsRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}!`);
});