import { useState, useEffect } from "react";
import type { CharactersProps } from "../types.ts";
import CharacterPreview from "./CharacterPreview.tsx";


export default function CharacterListContent() {
    const [numCharacters, setNumCharacters] = useState(5);
    const [characters, setCharacters] = useState<CharactersProps[]>([]);

    useEffect(() => {
        async function getData() {
            const rawData = await fetch(
                `https://api-blue-archive.vercel.app/api/characters?page=1&perPage=${numCharacters}`); /*this api does not support limit, if use limit, it would only show 20 character as default 1 page output*/
            const jsonRes = await rawData.json();
            setCharacters(jsonRes.data);
        }
        getData()
            .then(() => console.log("Everything is good"))
            .catch((e) => console.log("A bug, " + e + " occurred"));
    }, [numCharacters]);


    return (
        <div>
            <h2>Blue Archive Characters</h2>

            <input type="number" placeholder="Number of characters"
                   value={numCharacters}
                   min={1}
                   onChange={(e) => setNumCharacters(Number(e.target.value))} />
                <p>Number of Characters shown: {numCharacters}</p>
                <div>
                    {characters.map((a) => {
                        return <CharacterPreview character={a} key={a._id}/>
                    })}
                </div>
        </div>
    );
}