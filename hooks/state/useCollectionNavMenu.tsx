import { stat } from 'fs'
import React, { SetStateAction, useEffect, useState } from 'react'

interface IState {
    items:{
        [key:string]:IELState
    }
    dispatch:{
        [key:string]:(state:IELState) => any
    }
}

interface IELState{
    name:string;
    category:number;
}
const useCollectionNavMenu = () => {

  const [availability,setAvailability] = useState<IELState>({name:"Availability",category:1})
  const [price,setPrice] = useState<IELState>({name:"Price",category:1})
  const [color,setColor] = useState<IELState>({name:"Color",category:1})
  const [bestSelling,setBestSelling] = useState<IELState>({name:"Best Selling",category:1})
  const [products,setProducts] = useState<IELState>({name:"Products",category:1})

  const [state,setState] = useState<IState | null>(null)

  useEffect(()=>{
    const id = setTimeout(() => {
        setState({
            items:{
                availability,
                price,
                color,
                bestSelling,
                products
            },
            dispatch:{
                setAvailability,
                setPrice,
                setColor,
                setBestSelling,
                setProducts
            }
        })
    }, 0)
    return clearTimeout(id)
  },[availability,price,color,bestSelling,products])

  return { state, setState }
}

export default useCollectionNavMenu
