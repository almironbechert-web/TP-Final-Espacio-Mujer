import { BrowserRouter,Routes,Route } from "react-router-dom"
import { Contact } from "../views/Contact"
import { Home } from "../views/Home"
import { Treatments } from "../views/Treatments"
import { NavBar } from '../components/NavBar'
import { Footer } from "../components/Footer"
import { TreatmentCreate } from "../views/TreatmentCreate"
import { Login } from "../views/Login"
import { ProtectedRoute } from "../components/ProtectedRoute"
import { TreatmentEdit } from "../views/TreatmentEdit"
import { NotFound } from "../views/NotFound"

const RouterApp = () => {
    return <>
        
        <BrowserRouter>
            <NavBar />
           <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/tratamientos" element={<Treatments />}/>
                <Route path="/contacto" element={<Contact />}/>

                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/admin/tratamientos/nuevo" element={<TreatmentCreate />} />
                    <Route path="/admin/tratamientos/:id/editar" element={<TreatmentEdit />} />
                </Route>

                <Route path="*" element={<NotFound />} />

            </Routes>
            <Footer />
        </BrowserRouter>
        
    </>
}

export { RouterApp }