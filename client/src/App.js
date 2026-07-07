//Atividade: criar rotas de vagas e pagina de post
import React from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Main from "./pages/main";
import Cadastro from "./pages/cadastro";
import HomePage from "./pages/homePage";
import Vagas from "./pages/vagas";

function App(){
   return(
       <BrowserRouter>
       <Routes>
           <Route  path="/" exact element = {< Main />}/>
           <Route  path="/registrar"  element = {< Cadastro />}/> 
           <Route  path="/home"  element = {< HomePage />}/> 
           <Route  path="/vagas"  element = {< Vagas />}/> 
           </Routes>
       </BrowserRouter>
   )
}

export default App;