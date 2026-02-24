import { Route, Routes } from "react-router-dom"
import Footer from "./Components/Footer"
import Navbar from "./Components/Navbar"
import About from "./Pages/About"
import ProductList from "./Components/ProductList"
import Contact from "./Pages/Contact"
import NotFound from "./Pages/NotFound"
import ProductDetails from "./Components/ProductDetails"
import { Offline, Online } from "react-detect-offline"
function App() {
  return (
    <>
      <Online>
        <Navbar/>
        <Routes>
          <Route path="/" element={<ProductList/>}/>
          <Route path="/about" element={<About />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="*" element={<NotFound />}/>
        </Routes>
        <Footer/>
      </Online>
      <Offline>
        <div className="offline-message d-flex justify-content-center align-items-center">
          <div className="alert alert-danger text-center p-4 rounded shadow-sm">
            You are offline. Please check your internet connection.
          </div>
        </div>
      </Offline>
    </>
  )
}

export default App
