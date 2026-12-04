import React, { useRef } from 'react'
import MenuItem from './item.component';

interface IState{
    name:string;
    val?:string;
}

interface MenuProps{
    content1?:IState;
    content2?:IState;
    content3?:IState;
    innerRef:HTMLDivElement
    setActive:(state:IState )=>any;
    handleMenu:() => void
}
const Menu:React.FC<MenuProps> = ({innerRef,setActive,content1,content2,content3,handleMenu}) => {
  return (
      <div ref={innerRef} className="footer-foot-menu hidden w-[100%] absolute top-14 left-1/2 -translate-x-1/2 p-3">
            <MenuItem 
             dataVal='CAD'
             content={content1?.name}
             setActive={setActive}
             innerRef={innerRef}
             handleMenu={handleMenu}
            />
            <MenuItem 
             dataVal='EU'
             content={content2?.name}
             setActive={setActive}
             innerRef={innerRef}
             handleMenu={handleMenu}
            />
            <MenuItem 
             dataVal='USD'
             content={content3?.name}
             setActive={setActive}
             innerRef={innerRef}
             handleMenu={handleMenu}
            />
    </div>
  )
}

export default Menu
