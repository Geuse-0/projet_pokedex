import { BrowserRouter , Route, Routes } from "react-router-dom"
import Accueil from "./Page/Accueil/Accueil"
import Details from "./Page/Detail/Details"
function App() {
  

  return (
    <div>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Accueil/>} />
    <Route path="/Details/:id" element={<Details/>} />
   </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
