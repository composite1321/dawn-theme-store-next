import React, { useRef, useState } from 'react'
import Menu from './menu.component';
import { handleMenu } from '@/lib/handleMenu';

interface IState{
    name:string;
    val?:string;
}

interface MenuWrapperProps{
    active:IState   ;
    setActive:(state:IState) => any;
    content1:IState;
    content2:IState;
    content3:IState;
}

const MenuWrapper:React.FC<MenuWrapperProps> = ({active,setActive,content1,content2,content3}) => {

  const menuRef = useRef<HTMLDivElement>(null)

  return (
    <div className="footer-foot-menu-wrapper relative top-0 left-0 w-[100%]">
        <div onClick={()=>handleMenu(menuRef.current)} className="footer-foot-menu-header cursor-pointer hover:bg-neutral-300 transition-all p-3 border-1 border-neutral-300">{active.name} {content1?.val ? active.val : null}</div>
        <Menu 
            innerRef={menuRef}
            setActive={setActive}
            handleMenu={handleMenu}
            content1={content1}
            content2={content2}
            content3={content3}
        />
    </div>  
  )
}

export default MenuWrapper
