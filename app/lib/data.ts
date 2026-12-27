import postgres from 'postgres';
import { ProfileProps } from './definitions';

const sql = postgres(process.env.POSTGRES_URL!, {ssl: 'disable'})

export async function fetchProfiles() {
    try {
        const data = await sql<ProfileProps[]>`SELECT * FROM PROFILE`;
        
        return data
    } catch(error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch profiles');
    }
}

export async function fetchProfile(key: string) {
    try {
        const data = await sql`SELECT * FROM PROFILE WHERE id=${key}`;
        
        return data[0]
    } catch(error) {
        console.error("Database error:", error);
        throw new Error("Failed to fetch profile");
    }
}

export async function deleteProfile(key:string) {
    try {
        const status = await sql`DELETE FROM PROFILE WHERE id=${key}`
        
        console.log(status)
    } catch(error) {
        console.error('Database error:', error);
        throw new Error('Failed to delete profile');
    }
}