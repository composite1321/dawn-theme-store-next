import React, { useEffect, useState } from 'react'
import gsap from 'gsap'
import useCollectionNavMenu, { IELState } from '@/hooks/state/useCollectionNavMenu'
import useCollectionNavMenuRefs from '@/hooks/refs/useCollectionNavMenuRefs'
import { NavComponents } from './nav'
import FilteringChoice from './nav/filtering-choice.component'
const Nav = () => {

    const { availabiltyMenuRef,priceMenuRef,colorMenuRef,bestSellingMenuRef,productsMenuRef } = useCollectionNavMenuRefs()
    const { state, setState } = useCollectionNavMenu()
    const [filteringChoice,setFilteringChoice] = useState<IELState[]>([])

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
            state?.items.availability as IELState,
            state?.items.price as IELState,
            state?.items.color as IELState,
            state?.items.bestSelling as IELState,
            state?.items.products as IELState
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
        <NavComponents.MenuWrapper>
            <NavComponents.ActiveItem 
                active={state?.items?.availability?.name} 
                innerRef={availabiltyMenuRef} 
                handleMenu={handleMenu} 
            />
            <NavComponents.Menu 
                category1='Category 1'
                category2='Category 2'
                category3='Category 3'
                innerRef={availabiltyMenuRef}
                state={state}
                stateKey="availability"
                setStateKey="setAvailability"
            />
        </NavComponents.MenuWrapper>
         <NavComponents.MenuWrapper>
            <NavComponents.ActiveItem 
                active={state?.items?.price?.name} 
                innerRef={priceMenuRef} 
                handleMenu={handleMenu} 
            />
            <NavComponents.Menu 
                category1='Category 1'
                category2='Category 2'
                category3='Category 3'
                innerRef={priceMenuRef}
                state={state}
                stateKey="price"
                setStateKey="setPrice"
            />
        </NavComponents.MenuWrapper>
        <NavComponents.MenuWrapper>
            <NavComponents.ActiveItem 
                active={state?.items?.color?.name} 
                innerRef={colorMenuRef} 
                handleMenu={handleMenu} 
            />
            <NavComponents.Menu 
                category1='Category 1'
                category2='Category 2'
                category3='Category 3'
                innerRef={colorMenuRef}
                state={state}
                stateKey="color"
                setStateKey="setColor"
            />
        </NavComponents.MenuWrapper>
     </div>
      <FilteringChoice items={filteringChoice} />
      <div className="collection-nav-column w-1/4 justify-end flex gap-5">
          Sort By:
          <NavComponents.MenuWrapper>
            <NavComponents.ActiveItem 
                active={state?.items?.bestSelling?.name} 
                innerRef={bestSellingMenuRef} 
                handleMenu={handleMenu} 
            />
            <NavComponents.Menu 
                category1='Category 1'
                category2='Category 2'
                category3='Category 3'
                innerRef={bestSellingMenuRef}
                state={state}
                stateKey="bestSelling"
                setStateKey="setBestSelling"
            />
        </NavComponents.MenuWrapper>
          <NavComponents.MenuWrapper>
            <NavComponents.ActiveItem 
                active={state?.items?.products?.name} 
                innerRef={productsMenuRef} 
                handleMenu={handleMenu} 
            />
            <NavComponents.Menu 
                category1='Category 1'
                category2='Category 2'
                category3='Category 3'
                innerRef={productsMenuRef}
                state={state}
                stateKey="products"
                setStateKey="setProducts"
            />
        </NavComponents.MenuWrapper>
      </div>
    </div>
  )
}

export default Nav
