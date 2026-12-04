import { combineReducers } from "redux";
import shopReducer from "./shop.reducer";
import apiReducer from "./api.reducer";



export const reducers = combineReducers({
    shop:shopReducer,
    api:apiReducer
})


export type State = ReturnType<typeof reducers> 