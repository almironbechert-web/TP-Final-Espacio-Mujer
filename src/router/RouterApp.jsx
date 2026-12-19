import { BrowserRouter,Routes,Route } from "react-router-dom"
import { Contact } from "../views/Contact"
import { Home } from "../views/Home"
import { Treatments } from "../views/Treatments"
import { NavBar } from '../components/NavBar'
import { Footer } from "../components/Footer"
import { TreatmentCreate } from "../views/TreatmentCreate"

const RouterApp = () => {
    return <>
        
        <BrowserRouter>
            <NavBar />
           <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/tratamientos" element={<Treatments />}/>
                <Route path="/admin/tratamientos/nuevo" element={<TreatmentCreate />} />
                <Route path="/contacto" element={<Contact />}/>
            </Routes>
            <Footer />
        </BrowserRouter>
        
    </>
}

export { RouterApp }