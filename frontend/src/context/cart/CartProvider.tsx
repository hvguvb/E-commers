import { useEffect, useState, type FC, type PropsWithChildren,} from "react";
import { CartContext } from "./CartContext";
import type { CartItem } from "../../typs/CartItem";
import { BASE_URL } from "../../constants/baseURL";
import { useAuth } from "../Auth/AuthContext";

const CartProvider: FC<PropsWithChildren> = ({ children }) => {
  const {token} = useAuth()
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalAmount, setTotalAmount] = useState<number>(0)
  const [error, setError] = useState('')

  const mapCart = (cartData: any) => {
    setCartItems(
      cartData.itmes.map(({ product, quantaty }: any) => ({
        productId: product._id,
        title: product.name,
        image: product.image,
        quantity: quantaty,
        unitPrice: product.price,
      }))
    )
    setTotalAmount(cartData.totalprice)
  }

  useEffect(() => {
    if (!token) return
    const fetchCart = async () => {
      try {
        const response = await fetch(`${BASE_URL}/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!response.ok) {
          setError('Failed to fetch cart')
          return
        }
        mapCart(await response.json())
      } catch {
        setError('An error occurred while fetching cart')
      }
    }
    fetchCart()
  }, [token])

  const addItemToCart = async (productId: string) => {
    try{
        const response = await fetch(`${BASE_URL}/cart/items`,{
            method:"post",
            headers:{
                'Content-Type' : 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                productId,
                quantity:1
            })
        })
        if (!response.ok) {
            setError('Failed to add item to cart')
            return
        }
        const cartData = await response.json()
        if (!cartData){
            setError('Failed to retrieve cart data')
            return
        }
        mapCart(cartData)
    }catch(err){
        setError('An error occurred while adding item to cart')
    }
  }
  return (
    <CartContext.Provider value={{cartItems , totalAmount , addItemToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;