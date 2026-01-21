export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    username: string;
                    avatar: string | null;
                    phone: string | null;
                    city: string | null;
                    is_verified: boolean;
                    created_at: string;
                };
                Insert: {
                    id: string;
                    username: string;
                    avatar?: string | null;
                    phone?: string | null;
                    city?: string | null;
                    is_verified?: boolean;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    username?: string;
                    avatar?: string | null;
                    phone?: string | null;
                    city?: string | null;
                    is_verified?: boolean;
                    created_at?: string;
                };
            };
            pets: {
                Row: {
                    id: string;
                    name: string;
                    breed: string;
                    age: string;
                    gender: '妹妹' | '弟弟';
                    weight: string | null;
                    location: string | null;
                    latitude: number | null;
                    longitude: number | null;
                    tags: string[];
                    description: string | null;
                    image: string | null;
                    is_vaccinated: boolean;
                    is_neutered: boolean;
                    has_chip: boolean;
                    is_dewormed: boolean;
                    owner_id: string | null;
                    status: 'available' | 'pending' | 'adopted';
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    breed: string;
                    age: string;
                    gender: '妹妹' | '弟弟';
                    weight?: string | null;
                    location?: string | null;
                    latitude?: number | null;
                    longitude?: number | null;
                    tags?: string[];
                    description?: string | null;
                    image?: string | null;
                    is_vaccinated?: boolean;
                    is_neutered?: boolean;
                    has_chip?: boolean;
                    is_dewormed?: boolean;
                    owner_id?: string | null;
                    status?: 'available' | 'pending' | 'adopted';
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    breed?: string;
                    age?: string;
                    gender?: '妹妹' | '弟弟';
                    weight?: string | null;
                    location?: string | null;
                    latitude?: number | null;
                    longitude?: number | null;
                    tags?: string[];
                    description?: string | null;
                    image?: string | null;
                    is_vaccinated?: boolean;
                    is_neutered?: boolean;
                    has_chip?: boolean;
                    is_dewormed?: boolean;
                    owner_id?: string | null;
                    status?: 'available' | 'pending' | 'adopted';
                    created_at?: string;
                };
            };
            adoption_applications: {
                Row: {
                    id: string;
                    pet_id: string;
                    applicant_id: string;
                    name: string;
                    phone: string;
                    city: string | null;
                    residence_type: string | null;
                    has_garden: boolean | null;
                    experience: string | null;
                    motivation: string | null;
                    status: 'pending' | 'approved' | 'rejected';
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    pet_id: string;
                    applicant_id: string;
                    name: string;
                    phone: string;
                    city?: string | null;
                    residence_type?: string | null;
                    has_garden?: boolean | null;
                    experience?: string | null;
                    motivation?: string | null;
                    status?: 'pending' | 'approved' | 'rejected';
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    pet_id?: string;
                    applicant_id?: string;
                    name?: string;
                    phone?: string;
                    city?: string | null;
                    residence_type?: string | null;
                    has_garden?: boolean | null;
                    experience?: string | null;
                    motivation?: string | null;
                    status?: 'pending' | 'approved' | 'rejected';
                    created_at?: string;
                };
            };
            conversations: {
                Row: {
                    id: string;
                    user1_id: string;
                    user2_id: string;
                    pet_id: string | null;
                    last_message: string | null;
                    last_message_at: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user1_id: string;
                    user2_id: string;
                    pet_id?: string | null;
                    last_message?: string | null;
                    last_message_at?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    user1_id?: string;
                    user2_id?: string;
                    pet_id?: string | null;
                    last_message?: string | null;
                    last_message_at?: string | null;
                    created_at?: string;
                };
            };
            messages: {
                Row: {
                    id: string;
                    conversation_id: string;
                    sender_id: string;
                    text: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    conversation_id: string;
                    sender_id: string;
                    text: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    conversation_id?: string;
                    sender_id?: string;
                    text?: string;
                    created_at?: string;
                };
            };
            favorites: {
                Row: {
                    user_id: string;
                    pet_id: string;
                    created_at: string;
                };
                Insert: {
                    user_id: string;
                    pet_id: string;
                    created_at?: string;
                };
                Update: {
                    user_id?: string;
                    pet_id?: string;
                    created_at?: string;
                };
            };
        };
        Views: {};
        Functions: {};
        Enums: {};
    };
}
