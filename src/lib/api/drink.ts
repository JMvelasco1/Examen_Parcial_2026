import { api } from "./axios"
import type {Drink} from "@/types";

export const getDrinkById = async (id:string) =>{
    const response  = await api.get<Drink> (`/lookup.php?i=${id}`);
    return response;
}

export const searchDrink = async (name:string) => {
    const response = await api.get<Drink>(`search.php?s=${name}`); 
    return response; 
}

export const randomDrink = async () => {
    const response = await api.get<Drink>(`/random.php`); 
    return response; 
}