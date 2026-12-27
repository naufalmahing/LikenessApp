'use client';

import { useState } from "react";
import LikeButton from "./like-button";
import MinusLikeButton from "./minus-like-button";
import { DeleteButton } from "./delete-button";
import { ProfileProps } from "../lib/definitions";
import { capitalizeName } from "../lib/util";


export default function ProfileCard({ id, profile }: {id: string; profile: ProfileProps }) {
    const [like, setLikes] = useState(0);

    const name = capitalizeName(profile.name)

    return <li key={ id } className="flex p-2 justify-between min-h-24 outline-2">
            <div>
                {name}
            </div>

            <div className="flex gap-1 items-start">
                <LikeButton likeFunc={() => setLikes(like+1)} />
                <MinusLikeButton likeFunc={() => setLikes(like-1) } />
                {like ? like : ''}
                {/* More icon */}
                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                    </svg>
                </button>
                {/* Delete icon */}
                <DeleteButton id={ id }/>
            </div>
            
    </li>
            
}