import React, { useRef, useState } from 'react'
import Menu from './menu.component';
import gsap from 'gsap';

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
