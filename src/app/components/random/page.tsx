'use client'; 
import { randomDrink } from "@/lib/api/drink";
import type {Drink,Drinks} from "@/types";
import {useState,useEffect} from "react";
import CocktailComponent from "../cocktail";
import Link from "next/link";
import Details from "../[id]/page";
import DetailsComponent from "../details";

const RandomDrinkDetails = () => {

const [drink,setDrink] = useState<Drinks[]>([])
const [error,setError] = useState<string>("");
const [loading,setLoading]= useState<boolean>(true);

const handleRandomDrink = async () => {
    const response = await randomDrink()
    .then((e)=>{setDrink(e.data.drinks)})
    .catch((e)=>{setError(`Ha habido un error: ${e}`)})
    .finally(()=>setLoading(false));
}

useEffect(()=>{
handleRandomDrink(); 
},[])


return(
    <div className="mainContainer">
        {!loading && drink &&
         <DetailsComponent drinks={drink}/>
         }
        <Link href="/">Home</Link>
    </div>
)

}

export default RandomDrinkDetails;