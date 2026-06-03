import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import productRouter from './routes/productRoutes.js';

const app = express();


const port  = process.env.PORT || 4000;
connectDB();

const allowedOrigins = 'http://localhost:5173'; // Update with your frontend URL in production

app.use(express.json());
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));


// API endpoints
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.use('/api/products', productRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});