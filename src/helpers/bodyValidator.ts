import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";
import { AppError } from "./appError";


export const validateBody =
    (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {


        if (!req.body || !req.body.data) {
            throw new AppError(
                "Validation Error: Request body is missing or does not contain 'data' property",
                400,
            );
        }

        console.log("req.body.data", req.body.data);

        const result = schema.safeParse(req.body.data);



        if (!result.success) {

            const message = result.error.issues
                .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
                .join(", ");

            console.log("validation error ", message);

            throw new AppError(
                "Validation Error" +
                message,
                400,
            );
        }

        req.body = result.data;

        next();
    }; 3