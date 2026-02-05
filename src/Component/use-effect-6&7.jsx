import { useEffect } from "react";
import { useState } from "react";
export default function UseEffect6_7() {
    const [loading, setLoading] = useState(true);
    const [pokemon, setPokemon] = useState("charizard");
    const [sprite, setSprite] = useState(null);
    const [type, setType] = useState("fire");
    const [types, setTypes] = useState();

    useEffect(() => {
        setLoading(true);
        fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((res) => res.json())
        .then(data => {
            setPokemon(data.name);
            setLoading(false);
            setSprite(data.sprites.front_default);
            setType(data.types[0].type.name);
            setTypes(data.types.map((typeInfo) => typeInfo.type.name).join(", "));
        })
    },[pokemon]);
    return (
    <div>
        <h2>Pick Your Starter</h2>
        <select value={pokemon} onChange={(e) => setPokemon(e.target.value)}>
            <option value="charizard">Charizard</option>
            <option value="venusaur">Venusaur</option>
            <option value="blastoise">Blastoise</option>
        </select>
    {loading ? (
        <p>Loading sprite...</p>
      ) : (
        <div>
        <img src={sprite} alt={pokemon} />
        <p>{pokemon}</p>
        <p>Type: {types}</p>
        </div>
      )}
    </div>
    )
}