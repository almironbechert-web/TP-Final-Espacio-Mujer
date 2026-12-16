import { BrowserRouter,Routes,Route, Link } from "react-router-dom"
import { Contact } from "../views/Contact"
import { Home } from "../views/Home"
import { Treatments } from "../views/Treatments"

const RouterApp = () => {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/tratamientos" element={<Treatments />}/>
                <Route path="/contacto" element={<Contact />}/>
            </Routes>
        </BrowserRouter>
    </>
}

export { RouterApp }