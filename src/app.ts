import express from "express";
import cors from "cors";
import AuthRouter from "./router/router";
import { errorHandler } from "./helpers/errorHandler";


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        name: "Light Auth",
        status: "running",
        version: "1.0.0"
    });
});



app.use("/auth", AuthRouter);

app.use(errorHandler);


export default app;