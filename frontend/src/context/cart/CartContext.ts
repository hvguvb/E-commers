import { createContext ,useContext } from "react";
import type { CartItem} from "../../typs/CartItem";

interface CartContextType{
    cartItems : CartItem[]
    totalAmount : number
    addItemToCart : (productId: string) => void
    updateItemInCart : (productId: string, quantity: number) => void
    removeItemFromCart : (productId: string) => void
    clearCart : () => void
    checkout : (address: string) => Promise<boolean>
}

export const CartContext = createContext<CartContextType>({cartItems:[], totalAmount: 0, addItemToCart: () => {}, updateItemInCart: () => {}, removeItemFromCart: () => {}, clearCart: () => {}, checkout: async () => false})

export const useCart = ()=> useContext(CartContext)