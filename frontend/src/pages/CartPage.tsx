import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants/baseURL";
import { useAuth } from "../context/Auth/AuthContext";
import { useCart } from "../context/cart/CartContext";
import Box from "@mui/material/Box"
const CartPage = () => {
    const {token } = useAuth()
    const[error,setError] = useState('')
    const {cartItems, totalAmount} = useCart()
  return( <Container sx={{mt: 2}}>
    <Typography variant = "h4">mycart</Typography>
    {cartItems.map((item) => (
        <Box key={item.productId}>{item.title}</Box>
    ))}
  </Container>
)};

export default CartPage;