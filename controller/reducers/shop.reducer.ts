import { Action } from "../actions/shop.actions";
import * as Intefaces from '@/controller/intefaces'




export default function(state:Intefaces.IState,action:Action){
    switch(action.type){
        default:
            return {
                ...state
            }
    }
}