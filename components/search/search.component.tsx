import React, { useEffect, useState } from 'react'
import Nav from './nav/nav.component'
import Result from './result.component'
import axios from 'axios'
import gsap from 'gsap'
const Search = () => {

  const [items,setItems] = useState<any>([])
  const [matches,setMatches] = useState<any>([])
  const [pattern,setPattern] = useState<string>("c")

  const handleSearch = () =>{
    const regex = new RegExp(`^${pattern}`,'gi')
    const resultItems = items.filter((i:any) => regex.test(i.name))
    setMatches(resultItems)
  }

  const fetchTmpProducts = async() =>{
    const res = await axios.get('/api/product?type=all')
    const data = await res.data
    setItems(data.products)
  }

  const animateItems = () =>{
    gsap.fromTo('.product',{y:-50,opacity:0},{y:0,opacity:1,duration:0.3,stagger:0.05})
  }

  useEffect(()=>{
    handleSearch()
    animateItems()
  },[pattern])

  useEffect(()=>{
    setTimeout(() => {
        fetchTmpProducts()
    }, 0);
  },[])


  return (
    <div className='search-main'>
      <Nav len={items?.length} pattern={pattern} setPattern={setPattern} />
      <Result items={matches} />
    </div>
  )
}

export default Search
