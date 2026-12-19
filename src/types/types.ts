export type LoginRequest = {
    email: string;
    password: string;
};

export type RegisterRequest = {
    email: string;
    password: string;
};


export type currentApplicatios = "minimal-blog" | "billbook" | "lifetracker" | "roughnote"

export type LoginQuery = {
    appName?: currentApplicatios;
}


export type AuthProvider = "firebase" | "supabase" | "custom";

export interface Application {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    legacy_auth_provider: AuthProvider;
    is_active: boolean;
    created_at: string;
}




export interface Profile {
    id: string;
    display_name: string | null;
    avatar_url: string | null;
    created_at: string;
    updated_at: string;
}



export interface LinkedAccount {
    id: string;
    user_id: string;
    app_id: string;
    legacy_user_id: string;
    created_at: string;
}

export interface LinkedAccountWithApplication {
    legacy_user_id: string;
    applications: Pick<Application, "name" | "slug">[];
}