import { Action } from "../actions/api.actions";
import * as Intefaces from '@/controller/intefaces'
import { APITypes } from "../types";


const initState = {
    products:[]
}



export default function(state = initState,action:Action){
    switch(action.type){
        case APITypes.FETCH_ALL_PRODUCTS:
            return {
                ...state,
                products:action.products
            }
        default:
            return {
                ...state
            }
    }
}