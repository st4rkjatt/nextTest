// app.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth.routes";
dotenv.config();

const app = express();

// app.use(cors());
app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});
app.get("/check", (req, res) => {
    res.json({ message: "API is working" });
});
app.use("/api/auth", authRoutes);

export default app;