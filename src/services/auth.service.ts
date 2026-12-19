import { supabaseAuth } from "../db/supabase.auth";
import { DBFunctions } from "../db/db.functions";


export const AuthService = {
    async login(email: string, password: string) {

        const data = await DBFunctions.getUserByEmailPassword(email, password)

        console.log({ data });

        if (!data) {
            throw new Error("User not found")
        }

        const [profile, accounts] = await Promise.all([
            DBFunctions.getUserProfileById(data.id as string),
            DBFunctions.getUserAccountsById(data.id as string)
        ])


        console.log({ profile, accounts });


        if (!profile || !accounts) {
            throw new Error("User profile or accounts not found")
        }


        const userData = {
            id: data.id,
            profile: profile,
            accounts: accounts
        }





        return userData;
    },
    async register(email: string, password: string) {
        // Perform registration logic here (e.g., save user to a database)
        // For demonstration purposes, we'll just return a success message

        return {}
    }
}