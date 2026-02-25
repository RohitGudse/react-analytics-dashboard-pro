import { useEffect, useState } from "react";
import {generateData} from "../utils/generateData";

export function useData(){
    const [data, setData]=useState(null);
    const [loading, setLoading]= useState(true);

    useEffect(()=>{
        setTimeout(()=>{
            setData(generateData());
            setLoading(false);

        },1000);

    },[]);

    return {data,loading};
}