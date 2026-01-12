import axios from "axios";

const pokeapi = axios.create({
    baseURL: 'https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0'
})
export default pokeapi