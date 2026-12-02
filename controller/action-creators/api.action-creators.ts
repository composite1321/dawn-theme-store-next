import axios from 'axios';
import { Dispatch } from 'redux'; 
import { APITypes } from '../types';

const client = axios.create({
    baseURL:'/api'
})

export const fetchProducts = () => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get("/product?type=all")
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_ALL_PRODUCTS,
            products:data.products
        })
    }catch(err){
        console.log(err)
    }
}