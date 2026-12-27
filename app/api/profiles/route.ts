import { fetchProfiles } from "@/app/lib/data";


export async function GET(request: Request) {
    try {
        const users = await fetchProfiles()
        
        return new Response(JSON.stringify(users), {
            status:200,
            headers: {
                'Content-Type': 'application/json'
            }
        })
    } catch(error) {
        return new Response(JSON.stringify(error), {
            status: 404,
            headers: {
                'Content-Type':
                'application/json'
            }
        })
    }
}

export async function POST(request: Request) {
    const body = await request.json()
    const { name } = body;

    const newProfile = { id: Date.now(), name }

    return new Response(JSON.stringify(newProfile), {
        status: 201,
        headers: { 'Content-Type': 'application/json'}
    })
}