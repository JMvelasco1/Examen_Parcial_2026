"use client";


import { useEffect, useState } from "react";
import { api } from "@/lib/api/axios";
import { Drinks } from "@/types";
import CocktailComponent from "./components/cocktail";
import Link from "next/link";
import { searchDrink } from "@/lib/api/drink";
import "./components/styles.css";
const Home = () => {
  


 const [name, setName] = useState<string>("");
  const [finalName, setFinalName] = useState<string>("");
  const [loading,setLoading] = useState<boolean>(true); 
  const [drink,setDrink] = useState<Drinks[]>([])
  const [error,setError] = useState<string>(""); 

  const fetchDrinks = async(name:string) => {
    setLoading(true);
    
    if(!name || name=== null){
     //con esto me evito que llame a la api cuando no hay nombre
      return(<h1>Loading...</h1>)
    }else{
      const response = await searchDrink(finalName)
      .then((e)=>setDrink(e.data.drinks)).catch((e)=>{setError(`Ha habido un error, ${e}`)
    }).finally(()=>{setLoading(false)})
    }

  }


  useEffect(()=>{
    fetchDrinks(finalName)
  },[finalName])

  return (
    <>
    <div className="mainContainer">
      <input onChange={(e)=>{setName(e.target.value)}} value={name} placeholder={"Introduce a beverage"}/>
      <button onClick={()=>{setFinalName(name)}}>Search</button>
      <Link href={`/components/random`}><button>Dime algo bonito</button></Link>
      {error && <h3>{error}</h3>}
      <div>
       {!loading && <CocktailComponent drinks={drink}/>}
      </div>
      </div>
      </> 
  );


}
export default Home;