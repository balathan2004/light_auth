import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { LoginQuery, LoginRequest, RegisterRequest } from '../types/types';


export const AuthController = {
    async login(req: Request, res: Response) {
        const { email, password } = req.body as LoginRequest;

        const { appName } = req.query as LoginQuery



        const { profile, accounts, id } = await AuthService.login(email, password,);

        const filteredAccounts = accounts.filter(account => account.applications.slug === appName);

        console.log("<<<<<", JSON.stringify(accounts), ">>>>");

        const returnData = {
            user_id: id,
            profile: profile,
            accounts: filteredAccounts

        }



        res.json({
            data: returnData
        });
    },
    async register(req: Request, res: Response) {
        const { email, password } = req.body as RegisterRequest;

        // Perform registration logic here (e.g., save user to a database)
        // For demonstration purposes, we'll just return a success message

        res.json({
            message: `User ${email} registered successfully!`
        });
    }
}