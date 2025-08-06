import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Taskrouter from "./routes/Task.route.js";

dotenv.config();

const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use('/api/task', Taskrouter);

// Connect to MongoDB (clean version)
console.log(" MONGO_URI:", process.env.MONGODB_CONN);

mongoose.connect(process.env.MONGODB_CONN)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch(err => {
        console.error("MongoDB Connection Error:", err.message);
    });

app.listen(PORT, () => {
    console.log(" Server running on port:", PORT);
});
