import { Action } from "../actions/api.actions";
import * as Interfaces from '@/controller/interfaces'
import { APITypes } from "../types";


interface IState{
    products:Interfaces.IProduct[]
    carts:Interfaces.ICart[];
    cart:Interfaces.ICart | null;
    product:Interfaces.IProduct | null;
    users:Interfaces.IUser[];
    user:Interfaces.IUser | null;
    profile:Interfaces.IUser | null;
    msg:string | null;
    jwt:string | null;
}

const initState:IState = {
    products:[],
    carts:[],
    cart:null,
    product:null,
    users:[],
    user:null,
    profile:null,
    msg:null,
    jwt:null
}



export default function(state = initState,action:Action){
    switch(action.type){
        case APITypes.LOGIN_POST:
            return {
                ...state,
                profile:action.profile,
                jwt:action.jwt,
                msg:action.msg
            }
        case APITypes.SIGN_UP_POST:
            return {
                ...state,
                profile:action.profile,
                jwt:action.jwt,
                msg:action.msg
            }
        case APITypes.LOGOUT:
            return {
                ...state,
                profile:null,
                jwt:action.jwt,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ALL_PRODUCTS:
            return {
                ...state,
                products:action.products,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ONE_PRODUCT:
            return {
                ...state,
                product:action.product,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ALL_CARTS:
            return {
                ...state,
                carts:action.carts,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ONE_CART:
            return {
                ...state,
                cart:action.cart,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ALL_USERS:
            return {
                ...state,
                users:action.users,
                msg:action.msg
            }
        case APITypes.FETCH_GET_ONE_USER:
            return {
                ...state,
                user:action.user,
                msg:action.msg
            }
        case APITypes.UPDATE_POST_CART:
            return {
                ...state,
                cart:action.cart,
                msg:action.msg
            }
        case APITypes.UPDATE_POST_PRODUCT:
            return {
                ...state,
                product:action.product,
                msg:action.msg
            }
        case APITypes.UPDATE_POST_PROFILE:
            return {
                ...state,
                profile:action.profile,
                msg:action.msg
            }
        case APITypes.UPDATE_POST_USER:
            return {
                ...state,
                user:action.user,
                msg:action.msg
            }
        default:
            return {
                ...state
            }
    }
}