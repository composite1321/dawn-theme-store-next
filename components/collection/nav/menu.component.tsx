import { IELState } from '@/hooks/state/useCollectionNavMenu';
import React from 'react'
import NavItem from './nav-item.component';
import gsap from 'gsap';

interface IState{
    items:{
        [key:string]:IELState
    };
    dispatch:{
        [key:string]:(state:IELState) => any;
    };
}

interface MenuProps{
    innerRef:HTMLDivElement;
    category1:string;
    category2:string;
    category3:string;
    handleMenu:(ref:any) => void;
    state:IState | null;
    setState:(state:IELState) => any;
    setStateKey:string;
    stateKey:string;
}

const Menu:React.FC<MenuProps> = ({innerRef,category1,category2,category3,state,stateKey,setStateKey,setState}) => {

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

  return (
    <div ref={innerRef} className="collection-nav-menu hidden w-max cursor-pointer p-2 absolute top-12 left-1/2 -translate-x-1/2 bg-white">
        <NavItem 
            innerRef={innerRef}
            category={category1}
            handleMenu={handleMenu}
            state={state}
            setState={setState}
            stateKey={stateKey}
            setStateKey={setStateKey}
        />
        <NavItem 
            innerRef={innerRef}
            category={category2}
            handleMenu={handleMenu}
            state={state}
            setState={setState}
            stateKey={stateKey}
            setStateKey={setStateKey}
        />
        <NavItem 
            innerRef={innerRef}
            category={category3}
            handleMenu={handleMenu}
            state={state}
            setState={setState}
            stateKey={stateKey}
            setStateKey={setStateKey}
        />
    </div>
  )
}

export default Menu
