import { useState } from "react";
export const useFilter=()=>{
    const[range, setRange]=useState("7d");
    return {range, setRange}; 
}