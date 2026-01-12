import React from 'react'
import pokeapi from '../../Gestion-api/pokeapi'
import {useEffect, useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
function Accueil() {
    
const [pokemon , setPokemon]= useState([])

    useEffect(() => {
  pokeapi.get("/pokemon?limit=10").then(async res => {
    const details = await Promise.all(
      res.data.results.map(p => axios.get(p.url).then(r => r.data))
    );
    setPokemon(details);
  });
}, []);

  return (
    <Link to='/Details/:id'>
        {pokemon.map(item =>(
           <div key={item.id}>
            <img src={item.sprites.front_default} alt={item.name} />
           <h3>{item.name}</h3>
           </div> 
        ))}
    </Link>
  )

}

export default Accueil