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
    const items = Array.isArray(cartData?.itmes) ? cartData.itmes : []
    setCartItems(
      items
        // skip items whose product was deleted (populate returns null)
        .filter((item: any) => item?.product && typeof item.product === 'object')
        .map(({ product, quantaty, uniprice }: any) => ({
          productId: String(product._id),
          title: product.name,
          image: product.image,
          quantity: quantaty,
          unitPrice: uniprice ?? product.price,
        }))
    )
    setTotalAmount(cartData?.totalprice ?? 0)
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
      } catch (err) {
        console.error('Fetch cart error:', err)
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
        console.error('Add to cart error:', err)
        setError('An error occurred while adding item to cart')
    }
  }

  const updateItemInCart = async (productId: string, quantity: number) => {
    try{
        const response = await fetch(`${BASE_URL}/cart/items`,{
            method:"put",
            headers:{
                'Content-Type' : 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                productId,
                quantity
            })
        })
        if (!response.ok) {
            setError('Failed to update item in cart')
            return
        }
        const cartData = await response.json()
        if (!cartData){
            setError('Failed to retrieve cart data')
            return
        }
        mapCart(cartData)
    }catch(err){
        console.error('Update cart error:', err)
        setError('An error occurred while updating item in cart')
    }
  }

  const removeItemFromCart = async (productId: string) => {
    try{
        const response = await fetch(`${BASE_URL}/cart/items/${encodeURIComponent(productId)}`,{
            method:"delete",
            headers:{
                'Authorization': `Bearer ${token}`
            }
        })
        if (!response.ok) {
            setError('Failed to remove item from cart')
            return
        }
        const cartData = await response.json()
        if (!cartData){
            setError('Failed to retrieve cart data')
            return
        }
        mapCart(cartData)
    }catch(err){
        console.error('Remove from cart error:', err)
        setError('An error occurred while removing item from cart')
    }
  }

  const clearCart = async () => {
    try{
        const response = await fetch(`${BASE_URL}/cart`,{
            method:"delete",
            headers:{
                'Authorization': `Bearer ${token}`
            }
        })
        if (!response.ok) {
            setError('Failed to clear cart')
            return
        }
        const cartData = await response.json()
        if (!cartData){
            setError('Failed to retrieve cart data')
            return
        }
        mapCart(cartData)
    }catch(err){
        console.error('Clear cart error:', err)
        setError('An error occurred while clearing cart')
    }
  }

  const checkout = async (address: string) => {
    try{
        const response = await fetch(`${BASE_URL}/cart/checkout`,{
            method:"post",
            headers:{
                'Content-Type' : 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                address
            })
        })
        if (!response.ok) {
            setError('Failed to place order')
            return false
        }
        // the backend marks this cart as completed, so start fresh
        setCartItems([])
        setTotalAmount(0)
        return true
    }catch(err){
        console.error('Checkout error:', err)
        setError('An error occurred while placing order')
        return false
    }
  }
  return (
    <CartContext.Provider value={{cartItems , totalAmount , addItemToCart , updateItemInCart , removeItemFromCart , clearCart , checkout }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;