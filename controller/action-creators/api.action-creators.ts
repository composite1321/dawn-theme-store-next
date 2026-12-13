import axios from 'axios';
import { Dispatch } from 'redux'; 
import { APITypes } from '../types';
import * as Interfaces from '../interfaces'

const authClient = axios.create({
    baseURL:'/api/auth',
})

const client = axios.create({
    baseURL:'/api/routes/main',
    withCredentials:true,
    headers: {
        "Content-Type": "application/json",
    },
})
export const loginPost = (email:string,password:string) => async(dispatch:Dispatch)=>{
    try{
        const res = await authClient.post(`/login`,{email,password})
        const data = await res.data
        dispatch({
            type:APITypes.LOGIN_POST,
            profile:data.profile,
            jwt:data.jwt,
            msg:null
            
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.LOGIN_POST,
            msg:err
        })
    }
}
export const signUpPost = (user:Interfaces.IUser) => async(dispatch:Dispatch)=>{
    try{
        const res = await authClient.post(`/register`,user)
        const data = await res.data
        dispatch({
            type:APITypes.LOGIN_POST,
            profile:data.profile,
            jwt:data.jwt,
            msg:null
            
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.SIGN_UP_POST,
            msg:err
        })
    }
}
export const logout = () => async(dispatch:Dispatch)=>{
    try{
        const res = await authClient.get('/api/logout')
        const data = await res.data
        dispatch({
            type:APITypes.LOGOUT,
            msg:"Logged Out Succefully",
            jwt:res.data.jwt
        })
    } catch(err){
        console.log(err)
        dispatch({
            type:APITypes.LOGOUT,
            msg:err,
        })
        throw new Error("Logout Not Realized")
    }   
    
}
export const fetchGetAllUsers = () => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/user?type=all`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ALL_USERS,
            users:data.users,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ALL_USERS,
            msg:err
        })
    }
}
export const fetchGetOneUser = (id:number) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/user?type=one&id=${id}`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ONE_USER,
            user:data.user,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ONE_USER,
            msg:err
        })
    }
}
export const fetchGetAllCart = () => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/cart?type=all`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ALL_CARTS,
            carts:data.carts,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ALL_CARTS,
            msg:err
        })
    }
}
export const fetchGetOneCart = (id:number) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/cart?type=one&id=${id}`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ONE_CART,
            cart:data.cart,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ONE_CART,
            msg:err
        })
    }
}
export const fetchGetAllProducts = () => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/product?type=all`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ALL_PRODUCTS,
            products:data.products,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ALL_PRODUCTS,
            msg:err
        })
    }
}
export const fetchGetOneProduct = (id:number) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.get(`/product?type=one&id=${id}`)
        const data = await res.data
        dispatch({
            type:APITypes.FETCH_GET_ONE_CART,
            product:data.product,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.FETCH_GET_ONE_PRODUCT,
            msg:err
        })
    }
}

export const updateCart = (cart:Interfaces.ICart) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.post(`/update?type=cart`,cart)
        const data = await res.data
        dispatch({
            type:APITypes.UPDATE_POST_CART,
            cart:data.cart,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.UPDATE_POST_CART,
            msg:err
        })
    }
}
export const updateProduct = (product:Interfaces.IProduct) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.post(`/update?type=product`,product)
        const data = await res.data
        dispatch({
            type:APITypes.UPDATE_POST_PRODUCT,
            product:data.product,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.UPDATE_POST_PRODUCT,
            msg:err
        })
    }
}
export const updateUser = (user:Interfaces.IUser) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.post(`/update?type=user`,user)
        const data = await res.data
        dispatch({
            type:APITypes.UPDATE_POST_USER,
            user:data.user
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.UPDATE_POST_USER,
            msg:err
        })
    }
}
export const updateProfile = (profile:Interfaces.IUser) => async(dispatch:Dispatch)=>{
    try{
        const res = await client.post(`/update?type=profile`,profile)
        const data = await res.data
        dispatch({
            type:APITypes.UPDATE_POST_PROFILE,
            profile:data.profile,
            msg:null
        })
    }catch(err){
        console.log(err)
        dispatch({
            type:APITypes.UPDATE_POST_PROFILE,
            msg:err
        })
    }
}


