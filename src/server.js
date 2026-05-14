import app from "./app.js";
import connectDB from "./config/dbconnect.js";

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});