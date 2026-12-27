import { fetchProfiles } from "../lib/data";
import ProfileCard from "./profile-card";


export default async function ProfileCardContainer() {
    const profiles = await fetchProfiles(); // this is type ProfileProps[]

    return  <div className="w-full p-2 outline-2">
        <div className="flex flex-col gap-4 min-h-96 outline-2">
          <ul>
                {profiles.map((profile) => (
                  <ProfileCard key={ profile.id } id={ profile.id } profile={ profile }/>
                ))}
          </ul>
        </div>
      </div>
}