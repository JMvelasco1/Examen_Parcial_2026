"use client";
import { getDrinkById } from "@/lib/api/drink";
import { Drinks } from "@/types";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import DetailsComponent from "../details";
import Link from "next/link";
const Details = () => {
  const { id } = useParams();

  const [drink, setDrink] = useState<Drinks[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getDrinkById(String(id))
      .then((res) => {
        setDrink(res.data.drinks);
      })
      .catch((e: AxiosError) => {
        setError(e.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);


  console.log(drink);
  return (
    <div>
      {drink.map((e)=>{
        return(
        <div>
            <DetailsComponent id={e.idDrink} drinks={drink}/>
            <Link href="/">Home</Link>
        </div>)
      })}
    </div>
  );
};

export default Details;
