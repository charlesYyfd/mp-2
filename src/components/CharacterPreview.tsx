import styled from "styled-components";
import type { CharactersProps } from "../types.ts";


const CharacterPreviewDiv = styled.div`
    margin:10px;
    padding: 4px;
    width: 400px;
    background-color: lightblue;
`;



export default function CharacterPreview({ character } : { character: CharactersProps }) {
    return(
        <CharacterPreviewDiv>
            <h3>{character.name}</h3>
            <img src={character.photoUrl} alt={character.name} width={200} />
            <p>Birthday: {character.birthday}</p>
            <p>School: {character.school}</p>
            <img src={character.imageSchool} alt={character.school} width={100} />
            <p>DamageType: {character.damageType}</p>

        </CharacterPreviewDiv>
    );
}