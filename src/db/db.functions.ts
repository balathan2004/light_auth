import { AppError } from "../helpers/appError"
import { supabaseAuth } from "./supabase.auth"
import { supabaseAdmin } from "./supabase.admin"
import { LinkedAccountWithApplication, Profile } from "../types/types"
export const DBFunctions = {


    async getUserByEmailPassword(email: string, password: string) {
        const { data, error } = await supabaseAuth.auth.signInWithPassword({
            email: email,
            password: password
        })

        if (data) {
            return data.user
        }
        if (error) {
            throw new AppError(error.message)
        }
    },



    async getUserProfileById(id: string) {
        const { data, error } = await supabaseAdmin.from('profiles').select('*').eq('id', id).single()


        if (data) {
            return data as Profile
        }
        if (error) {
            throw new AppError(error.message)
        }
    },

    async getUserAccountsById(id: string) {

        const { data, error } = await supabaseAdmin.from('linked_accounts').select(`
          legacy_user_id,
          applications!inner (
            name,
            slug
          )
        `).eq('user_id', id)




        if (data) {

            return data as LinkedAccountWithApplication[]
        }
        if (error) {
            throw new AppError(error.message)
        }


    },




}