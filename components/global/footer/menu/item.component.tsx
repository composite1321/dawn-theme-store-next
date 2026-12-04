import React, { MutableRefObject } from 'react'

interface IState{
    name:string;
    val?:string;
}

interface MenuItemProps{
    dataVal?:string;
    content:string;
    innerRef:HTMLDivElement
    handleMenu:(ref:any)=> void;
    setActive:(state:IState) => any
}
const MenuItem:React.FC<MenuItemProps> = ({dataVal,content,innerRef,handleMenu,setActive}) => {
  return (
    <div onClick={(e:any)=>{
    setActive({
        name:e.target.textContent,
        val:e.target.dataset.val
    })
    handleMenu(innerRef.current)
    }} data-val={dataVal} className="footer-foot-menu-item p-3 transition-all hover:bg-neutral-300 cursor-pointer">{content}</div>
  )
}

export default MenuItem
