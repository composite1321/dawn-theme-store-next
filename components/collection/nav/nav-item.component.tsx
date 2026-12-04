import { IELState } from '@/hooks/state/useCollectionNavMenu';
import React from 'react'

interface IState{
    items:{
        [key:string]:IELState
    };
    dispatch:{
        [key:string]:(state:IELState) => any;
    };
}

interface NavItemProps{
    handleMenu:(ref:any) => void;
    state:IState | null;
    innerRef:HTMLDivElement;
    category:string;
    stateKey:string;
    setStateKey:string;
}

const NavItem:React.FC<NavItemProps> = ({stateKey,state,setStateKey,handleMenu,category,innerRef}) => {
  return (
    <div onClick={(e:any)=>{    
        handleMenu(innerRef.current)
        if(state){
            state['dispatch'][setStateKey]({
                name:state['items'][stateKey]['name'],
                category:Number(e.target.textContent.split(" ")[1])
            })  
        }
    }} className="collection-nav-menu-item px-4 py-2 hover:bg-neutral-300">
        {category}
    </div>
  )
}

export default NavItem
