import app from "./app";
import { connectDB } from "./src/config/db";

const PORT = process.env.PORT || 5001;

console.log("🚀 Starting server...");

connectDB()
  .then(() => {
    console.log("✅ DB Connected");

    app.listen(PORT, () => {
      console.log(`🔥 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB connection failed:", err);
  });