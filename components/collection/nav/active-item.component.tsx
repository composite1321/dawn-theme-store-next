import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

interface ActiveItemProps{
    active:string;
    innerRef:HTMLDivElement;
    handleMenu:(ref:any) => void;
}
const ActiveItem:React.FC<ActiveItemProps> = ({active,innerRef,handleMenu}) => {
  return (
    <div onClick={()=>handleMenu(innerRef.current)} className="collection-nav-menu-header cursor-pointer flex items-center" >
        {active} 
        <FontAwesomeIcon className='ml-2' icon={faChevronDown} />
    </div>
  )
}

export default ActiveItem
