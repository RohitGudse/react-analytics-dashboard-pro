import { createContext,useContext,useState } from "react";
const ThemeContext=createContext();

export const ThemeProvider=({children})=>{
  const [dark,setDark]=useState(true);
  const toggle=()=>{
    document.body.style.background=dark?"#fff":"#0f172a";
    document.body.style.color=dark?"#000":"#fff";
    setDark(!dark);
  };
  return <ThemeContext.Provider value={{toggle}}>{children}</ThemeContext.Provider>;
};

export const useTheme=()=>useContext(ThemeContext);