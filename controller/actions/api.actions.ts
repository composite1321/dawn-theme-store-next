import { APITypes } from "../types"
import * as Interfaces from '../interfaces'

interface LoginPost{
    type:APITypes.LOGIN_POST,
    profile:Interfaces.IUser
    jwt:string;
    msg:string | null;
}
interface SignUpPost{
    type:APITypes.SIGN_UP_POST,
    profile:Interfaces.IUser
    jwt:string;
    msg:string | null;
}
interface Logout{
    type:APITypes.LOGOUT,
    jwt:string;
    msg:string;
}
interface FetchGetAllProducts{
    type:APITypes.FETCH_GET_ALL_PRODUCTS,
    products:Interfaces.IProduct[]
    msg:string | null;
}
interface FetchGetOneProduct{
    type:APITypes.FETCH_GET_ONE_PRODUCT,
    product:Interfaces.IProduct
    msg:string | null;

}
interface FetchGetAllUsers{
    type:APITypes.FETCH_GET_ALL_USERS,
    users:Interfaces.IUser[]
    msg:string | null;
}
interface FetchGetOneUser{
    type:APITypes.FETCH_GET_ONE_USER,
    user:Interfaces.IUser
    msg:string | null;
}
interface FetchGetAllCarts{
    type:APITypes.FETCH_GET_ALL_CARTS,
    carts:Interfaces.ICart
    msg:string | null;
}
interface FetchGetOneCart{
    type:APITypes.FETCH_GET_ONE_CART,
    cart:Interfaces.ICart
    msg:string | null;
}
interface UpdatePostCart{
    type:APITypes.UPDATE_POST_CART,
    cart:Interfaces.ICart
    msg:string | null;
}
interface UpdatePostUser{
    type:APITypes.UPDATE_POST_USER,
    user:Interfaces.IUser
    msg:string | null;
}
interface UpdatePostProduct{
    type:APITypes.UPDATE_POST_PRODUCT,
    product:Interfaces.IProduct
    msg:string | null;
}
interface UpdatePostProfile{
    type:APITypes.UPDATE_POST_PROFILE,
    profile:Interfaces.IUser
    msg:string | null;
}

export type Action = LoginPost | SignUpPost | Logout | FetchGetAllProducts | FetchGetOneProduct | FetchGetAllUsers | FetchGetOneUser | FetchGetAllCarts | FetchGetOneCart  | UpdatePostCart | UpdatePostProduct | UpdatePostProfile | UpdatePostUser


