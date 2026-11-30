import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants/baseURL";
import { useAuth } from "../context/Auth/AuthContext";
const CartPage = () => {
    const [cart, setCart] = useState()
    const {token } = useAuth()
    const[error,setError] = useState('')

    useEffect(() => {
        if (!token) {
            setError("User is not authenticated")
            return
        }
        const fetchCart = async () => {
            try {
                const response = await fetch(`${BASE_URL}/cart`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                if (!response.ok) {
                    setError("Unable to fetch cart data")
                    return
                }

                setCart(await response.json())
            } catch (error) {
                console.error("Error fetching cart:", error)
                setError("Unable to fetch cart data")
            }
        }

        fetchCart()
    }, [token])
    console.log("cart data:", cart)



    
  return( <Container sx={{mt: 2}}>
    <Typography variant = "h4">mycart</Typography>
  </Container>
)};

export default CartPage;