import Footer from "./components/Footer"
import Header from "./components/Header"
import Navbar from "./components/Navbar"
import Inicio from "./pages/Inicio"
import ProductosAxios from "./pages/ProductosAxios"
import { Route, Routes } from "react-router-dom"


function App() {

  return (
    <>
      <Header/>
      <Navbar/>
      <Routes>
        <Route path="/catalogo" element={<ProductosAxios />} />
        <Route path="*" element={<Inicio />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
