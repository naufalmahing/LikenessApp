import Image from "next/image";
import ProfileCard from "./card/profile-card";
import { fetchProfiles } from "./lib/data";
import Title from "./title";

export default async function Home() {
  const profiles = await fetchProfiles(); // this is type ProfileProps[]

  console.log(profiles);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Title name="Likeness" />

      <div>
        <ul>

          {profiles.map((profile) => (
              <ProfileCard key={ profile.id } profile={ profile }/>
          ))}

        </ul>
      </div>
    </div>
  );
}
