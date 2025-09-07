import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Inicio from './Inicio.jsx'

import Pendientes from './Pendientes.jsx'
import Comprados from './Comprados.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      <Routes>
        
        <Route path='/' element={<App/>}>
         <Route index element={<Inicio />} /> {/*Está indexado a App para que se enderize en la misma ruta*/}
         <Route path="pendientes" element={<Pendientes/>}></Route>
         <Route path="comprados" element={<Comprados/>}></Route>
       
        </Route>
       

      </Routes>


    </BrowserRouter>
   
  </StrictMode>
)
