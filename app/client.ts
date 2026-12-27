export async function deleteProfile(key: string) {
    const response = await fetch(`/api/profiles/${key}`, {
        method: "DELETE"
    })
    console.log('this is key', key)
    if (!response.ok ) {
        throw new Error("Failed to delete profile")
    }
}