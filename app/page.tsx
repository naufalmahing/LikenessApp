import Title from "./title";
import ProfileCardContainer from "./card/profile-card-container";
import { Suspense } from "react";

export default function Home() {

  return (
    <div className="flex m-3 flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex items-center justify-center w-full outline-2">
        <Title name="Likeness" />
      </div>
      
      <Suspense fallback={ <p>Loading card...</p> }>
        <ProfileCardContainer />
      </Suspense>
      
    </div>
  );
}
