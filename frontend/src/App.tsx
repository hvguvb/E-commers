import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Navbar from "./components/Navbar"
import RegisterPage from "./pages/RegisterPage"
import AuthProvider from "./context/Auth/AuthProvider"
import LoginPage from "./pages/loginPage"
import CartPage from "./pages/CartPage"
import ProtectedRoutes from "./components/ProtectedRouts"
import CartProvider from "./context/cart/CartProvider"
import CheckoutPage from "./pages/CheckoutPage"
import MyOrdersPage from "./pages/MyOrdersPage"
function App() {

  return (
    <AuthProvider>
    <CartProvider>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element ={<HomePage/>}/>
      <Route path= "/register" element={<RegisterPage/>} />
      <Route path= "/login" element={<LoginPage/>} />
      <Route element = {<ProtectedRoutes/>}>
      <Route path= "/cart" element={<CartPage/>} />
      <Route path= "/checkout" element={<CheckoutPage/>} />
      <Route path= "/my-orders" element={<MyOrdersPage/>} />
      </Route>

    </Routes>    
    </BrowserRouter>
    </CartProvider>
    </AuthProvider>
  )
}

export default App
