import { IMCart } from "./cart.model";
export interface IMUser{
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
    user_carts:IMCart[];
    current_card_id:number;
}
