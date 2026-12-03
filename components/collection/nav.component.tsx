import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import useCollectionNavMenu from '@/hooks/state/useCollectionNavMenu'
import useCollectionNavMenuRefs from '@/hooks/refs/useCollectionNavMenuRefs'
import { mutateCategory } from '@/lib/mutateCategory'
const Nav = () => {

    const { availabiltyMenuRef,priceMenuRef,colorMenuRef,bestSellingMenuRef,productsMenuRef } = useCollectionNavMenuRefs()
    const { state, setState } = useCollectionNavMenu()
    const [filteringChoice,setFilteringChoice] = useState<string[]>([])

    const handleMenu = (ref:HTMLDivElement | null) =>{
        if(ref){
            if(!ref.classList.contains('--open')){
                ref.classList.remove('hidden')
                ref.classList.add('--open')
                gsap.fromTo(ref,{y:50,opacity:0,rotateY:60},{y:0,rotateY:0,opacity:1,duration:0.3})
            }else{
                gsap.fromTo(ref,{y:0,opacity:1,rotateY:0},{y:50,rotateY:60,opacity:0,duration:0.3,onComplete:()=>{
                    ref.classList.add('hidden')
                    ref.classList.remove('--open')
                }})
            }
        }
    }

    const setFilteringItemsEffect = () =>{
        const tmpArr = [
            state?.items.availability as string,
            state?.items.price as string,
            state?.items.color as string,
            state?.items.bestSelling as string,
            state?.items.products as string
        ]
        setFilteringChoice(tmpArr)
    }


   useEffect(() => {
    const id = setTimeout(() => {
        setFilteringItemsEffect();
    }, 0);

    return () => clearTimeout(id);
}, [state]);

  return (
    <div className='collection-nav my-[50px] px-[80px] flex justify-between items-center'>
      <div className="collection-nav-column w-1/4 flex gap-5">
        Filter:
        <div className="collection-nav-menu-wrapper relative top-0 left-0">
            <div onClick={()=>handleMenu(availabiltyMenuRef.current)} className="collection-nav-menu-header cursor-pointer">
                Availability 
                <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
            </div>
            <div ref={availabiltyMenuRef} className="collection-nav-menu hidden w-max cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
                <div onClick={(e:any)=>{
                    handleMenu(availabiltyMenuRef.current)
                    state.dispatch.setAvailability({
                        name:"Availabilty",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 1
                </div>
                <div  onClick={(e:any)=>{
                    handleMenu(availabiltyMenuRef.current)
                    state.dispatch.setAvailability({
                        name:"Availabilty",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 2
                </div>
                <div onClick={(e:any)=>{
                    handleMenu(availabiltyMenuRef.current)
                    state.dispatch.setAvailability({
                        name:"Availabilty",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 3
                </div>
            </div>
        </div>
        <div className="collection-nav-menu-wrapper relative top-0 left-0">
            <div onClick={()=>handleMenu(priceMenuRef.current)} className="collection-nav-menu-header">
                Price 
                <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
            </div>
              <div ref={priceMenuRef} className="collection-nav-menu w-max hidden cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
                <div onClick={(e)=>{
                    handleMenu(priceMenuRef.current)
                    state.dispatch.setPrice({
                        name:"Price",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 1
                </div>
                <div onClick={(e)=>{
                    handleMenu(priceMenuRef.current)
                    state.dispatch.setPrice({
                        name:"Price",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 2
                </div>
                <div onClick={(e)=>{
                    handleMenu(priceMenuRef.current)
                    state.dispatch.setPrice({
                        name:"Price",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 3
                </div>
            </div>
        </div>
        <div className="collection-nav-menu-wrapper relative top-0 left-0">
            <div onClick={()=>handleMenu(colorMenuRef.current)} className="collection-nav-menu-header">
                Color
                <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
            </div>
              <div ref={colorMenuRef} className="collection-nav-menu w-max hidden cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
                <div onClick={(e)=>{
                    handleMenu(colorMenuRef.current)
                    state.dispatch.setColor({
                        name:"Color",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}  className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 1
                </div>
                <div onClick={(e)=>{
                    handleMenu(colorMenuRef.current)
                    state.dispatch.setColor({
                        name:"Color",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}   className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 2
                </div>
                <div onClick={(e)=>{
                    handleMenu(colorMenuRef.current)
                    state.dispatch.setColor({
                        name:"Color",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}   className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 3
                </div>
            </div>
        </div>
      </div>
      <div className="collection-nav-column w-max w-1/4 flex gap-5 items-center">
        <p className='font-bold'>Filtering Choice:</p>
        <div className='ml-2 flex gap-5'>{filteringChoice.map((f:string,i:number) => <p className='w-max' key={`filtering-choice-key-${i}`}>{f?.name} <div className='font-bold w-max'>{mutateCategory(f?.category)}</div></p>)}</div>
      </div>
      <div className="collection-nav-column w-1/4 justify-end flex gap-5">
        Sort By:
        <div className="collection-nav-menu-wrapper relative top-0 left-0">
            <div onClick={()=>handleMenu(bestSellingMenuRef.current)} className="collection-nav-menu-header">
                Best Selling
                <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
            </div>
              <div ref={bestSellingMenuRef} className="collection-nav-menu w-max hidden cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
                <div onClick={(e)=>{
                    handleMenu(colorMenuRef.current)
                    state.dispatch.setBestSelling({
                        name:"Best Selling",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}   className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 1
                </div>
                <div onClick={(e)=>{
                    handleMenu(colorMenuRef.current)
                    state.dispatch.setBestSelling({
                        name:"Best Selling",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}   className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 2
                </div>
                <div onClick={(e)=>{
                    handleMenu(bestSellingMenuRef.current)
                    state.dispatch.setBestSelling({
                        name:"Best Selling",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}   className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 3
                </div>
            </div>
        </div>
        <div className="collection-nav-menu-wrapper relative top-0 left-0">
            <div onClick={()=>handleMenu(productsMenuRef.current)} className="collection-nav-menu-header">
                Products
                <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
            </div>
              <div ref={productsMenuRef} className="collection-nav-menu w-max hidden cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
                <div  onClick={(e)=>{
                    handleMenu(productsMenuRef.current)
                    state.dispatch.setProducts({
                        name:"Products",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}    className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 1
                </div>
                <div  onClick={(e)=>{
                    handleMenu(productsMenuRef.current)
                    state.dispatch.setProducts({
                        name:"Products",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}    className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 2
                </div>
                <div  onClick={(e)=>{
                    handleMenu(productsMenuRef.current)
                    state.dispatch.setProducts({
                        name:"Products",
                        category:Number(e.target.textContent.split(" ")[1])
                    })
                }}    className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
                    Category 3
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Nav
