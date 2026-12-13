
export interface IMCart{
    id:number;
    user_id:number;
    items:IMCartItem[]
    createdAt:string;
    updatedAt:string;
}

export interface IMCartItem{
    id:number;
    img_url:string;
    name:string;
    quantity:number;
    price:number;
    cart_id:number;
}