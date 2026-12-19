import "dotenv/config";
import app from "./src/app";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Light Auth running on port ${PORT}`);
});