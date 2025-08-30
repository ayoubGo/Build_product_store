import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productRoutes from "./router/product.route.js";
import cors from "cors"
import path from "path"


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
console.log("port",PORT)
const __dirname = path.resolve();

app.use(cors());
app.use(express.json()) // allow us to accept JSON data in the req.body 

app.use("/api/products",productRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "/frontend/dist")));

    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    })
}


// console.log(process.env.MONGO_URI)

app.listen(PORT , () => {
    connectDB();
    console.log('server started at http://localhost:'+ PORT);
})



// xFsvdxWa1m7Tw3wn