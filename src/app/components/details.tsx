'use client'; 
import type { Drinks } from "@/types";
import { useEffect,useState } from "react";
import Link from "next/link";
import "./styles.css";
const DetailsComponent = (params:{id?:string,drinks?:Drinks[]}) => {



    const id = params.id; 
    const [drinks,setDrinks] = useState<Drinks[] | null> (params.drinks ? params.drinks:null);
    const [loading,setLoading] = useState<boolean>(true);
   useEffect(()=>{
    setLoading(true);
    setDrinks(drinks);  
    setLoading(false);
   },[id])
   
  return (
    <div>
      {!drinks && loading && <h1>Loading...</h1>}
      {drinks  &&
        drinks.map((e) => {
          return (
            <>
            <div className="mainContainer">
            
              <div key={e.idDrink} className="cocktail-info">
                <h1>{e.strDrink}</h1>
                <img src={e.strDrinkThumb} alt={e.strDrinkAlternate} />
                <p>{e.strAlcoholic}</p>
                <p>{e.strCategory}</p>
                <p>{e.strIBA}</p>
                <br/>
                <p>{e.strInstructions}</p>
                <br/>
               <ul>
  {e.strIngredient1 && <li>{e.strMeasure1} {e.strIngredient1}</li>}
  {e.strIngredient2 && <li>{e.strMeasure2} {e.strIngredient2}</li>}
  {e.strIngredient3 && <li>{e.strMeasure3} {e.strIngredient3}</li>}
  {e.strIngredient4 && <li>{e.strMeasure4} {e.strIngredient4}</li>}
  {e.strIngredient5 && <li>{e.strMeasure5} {e.strIngredient5}</li>}
  {e.strIngredient6 && <li>{e.strMeasure6} {e.strIngredient6}</li>}
  {e.strIngredient7 && <li>{e.strMeasure7} {e.strIngredient7}</li>}
  {e.strIngredient8 && <li>{e.strMeasure8} {e.strIngredient8}</li>}
  {e.strIngredient9 && <li>{e.strMeasure9} {e.strIngredient9}</li>}
  {e.strIngredient10 && <li>{e.strMeasure10} {e.strIngredient10}</li>}
  {e.strIngredient11 && <li>{e.strMeasure11} {e.strIngredient11}</li>}
  {e.strIngredient12 && <li>{e.strMeasure12} {e.strIngredient12}</li>}
  {e.strIngredient13 && <li>{e.strMeasure13} {e.strIngredient13}</li>}
  {e.strIngredient14 && <li>{e.strMeasure14} {e.strIngredient14}</li>}
  {e.strIngredient15 && <li>{e.strMeasure15} {e.strIngredient15}</li>}
</ul>
         </div>
            </div></>
          );
        })}
    </div>
  );
};
export default DetailsComponent;