import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { validateBody } from "../helpers/bodyValidator";
import { loginSchema, registerSchema } from "../schema/auth.schema";


const AuthRouter = Router()

AuthRouter.post("/login", validateBody(loginSchema), AuthController.login);



AuthRouter.post("/register", validateBody(registerSchema), AuthController.register);



export default AuthRouter;