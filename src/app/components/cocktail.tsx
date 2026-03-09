"use client";
import Link from "next/link";
import { Drinks } from "@/types";
import {useEffect, useState} from "react";
import "./styles.css";
export const CocktailComponent =  (params:{id?:string, drinks?:Drinks[]}) => {


    const id = params.id; 
    const [drinks,setDrinks] = useState<Drinks[] | null> (params.drinks ? params.drinks:null);

   useEffect(()=>{
    setDrinks(drinks);  
   },[id])

   
    return(
        <>
        <div>
            {drinks ? <div>
                {drinks.map((e)=>{
                    return(
                      <>
                      <div className="cocktail-info">
                      <Link href={`/components/${e.idDrink}`}><img src={e.strDrinkThumb}/></Link>
                      <h1>{e.strDrink}</h1>
                      </div>
                      </>  
                    )
                })}
    
                </div>:<h1>Loading...</h1>}
        </div>
        </>
    )

}

export default CocktailComponent;