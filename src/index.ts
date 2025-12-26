import dotenv from 'dotenv';
dotenv.config();
import express  from 'express';
import {connectDB} from './db/db';
import userRoutes from './routes/users-routes';
import productRoutes from './routes/products-routes';

const app=express();
const PORT =process.env.PORT || 3001;
app.use(express.json());
app.use('/api', userRoutes);
app.use('/api',productRoutes)

connectDB();
app.listen(PORT,()=>{
    console.log("Server is running...at 3000 port")
})