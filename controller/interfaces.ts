
export interface IProduct{
    id?:number;
    img_url:string;
    name:string;
    price:number;
    in_stock:number;
    description?:string;
}

export interface IUser{
    id:number;
    nickaname:string;
    email:string;
    password:string;
    first_name:string;
    last_name:string;
    address_1:string;
    address_2:string;
    country_code:string;
    state_code:string;
    city:string;
    zip:string;
    phone:string;
    is_admin:boolean;
    is_staff:boolean;
    cratedAt:string;
    updatedAt:string;
    user_carts:ICart[];
    current_card_id:number;
}

export interface ICart{
    id:number;
    user_id:number;
    current_for_user:IUser;
    items:ICartItem[]
    createdAt:string;
    updatedAt:string;
}
export interface ICard{
    id:number;
    payment_token:string;
    card_exp_month:number;
    card_exp_year:number;
    card_owner_name:string;
    user_id:number;
}
export interface ICartItem{
    id:number;
    img_url:string;
    name:string;
    quantity:number;
    price:number;
    cart_id:number;
}

export interface IPageProps{
    jwt:string;
}