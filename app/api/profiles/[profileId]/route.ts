import { fetchProfile, deleteProfile } from "@/app/lib/data";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ profileId: string }> }) {
    try {
        const { profileId } = await params
        
        const profile = await fetchProfile(profileId);

        return NextResponse.json(
            {
                profile: profile
            }, 
            {
                status: 200
            }
        )
    } catch(error) {
        console.error("Failed to get profile:", error)
        throw new Error("Failed to get profile")
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ profileId: string }> }) {
    try {
        const { profileId } = await params
        
        await deleteProfile(profileId);

        return NextResponse.json(
            {
                status: 200,
                message: "Profile deleted successfully"
            }
        )
    } catch(error) {
        console.error("Failed to delete profile:", error)
        throw new Error("Failed to delete profile")
    }
}