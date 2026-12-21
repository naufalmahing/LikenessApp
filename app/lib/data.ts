import postgres from 'postgres';
import { ProfileProps } from './definitions';

const sql = postgres(process.env.POSTGRES_URL!, {ssl: 'disable'})

export async function fetchProfiles() {
    'use cache'
    try {
        const data = await sql<ProfileProps[]>`SELECT * FROM PROFILE`;
        
        return data
    } catch(error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch profiles');
    }
}