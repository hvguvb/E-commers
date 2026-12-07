export interface OrderItem {
    productTitle : string
    productImage : string
    uniprice : number
    quantity : number
}

export interface Order {
    _id : string
    orderItems : OrderItem[]
    totalPrice : number
    address : string
}
