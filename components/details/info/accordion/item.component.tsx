import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react'

interface ItemProps{
    icon:any;
    title:string;
    content:string;
}
const Item:React.FC<ItemProps> = ({icon,title,content}) => {

  const [isOpen,setIsOpen] = useState<boolean>(false)

  return (
    <div className='details-accordion-item cursor-pointer css-text-body-1'>
      <div onClick={()=>setIsOpen(!isOpen)} className="details-accordion-item-header hover:bg-neutral-600 px-2 py-4  hover:text-neutral-300 transiton-all flex justify-between items-center">
        <div className='flex gap-3 items-center'>
          <FontAwesomeIcon icon={icon} />
         <h3 className='css-text-desktop-h3'>{title}</h3>
        </div>
        { !isOpen
          ? <FontAwesomeIcon icon={faChevronDown} />
          : <FontAwesomeIcon icon={faChevronUp} />
        }
      </div>
      {isOpen && <p className='details-accordion-item-content p-8 css-text-body-1'>{content}</p>}
    </div>
  )
}

export default Item
