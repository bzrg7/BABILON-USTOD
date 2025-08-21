import { Outlet } from "react-router-dom";
import Footer from "../components/footer/footer";
import Header from "../components/header/header";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setMode } from "../store/reducers/mode-slice/mode-slice";



export default function Layout(){
    const dispatch=useDispatch()
      const [theme, setTheme] = useState(localStorage.getItem("mode") || "dark");
      useEffect(() => {
        document.body.setAttribute("data-bs-theme", theme);  
        localStorage.setItem("mode", theme);
        dispatch(setMode(theme))
      }, [theme]);

    return <>
    <Header setTheme={setTheme} theme={theme}/>
    <Outlet/>
    <Footer/>
    </>
}