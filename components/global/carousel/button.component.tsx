import { faChevronCircleLeft, faChevronCircleRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

interface ButtonProps{
    direction:string;
    onClick:() => void;
}
const Button:React.FC<ButtonProps> = ({direction, onClick}) => {
  return (
    <div onClick={()=>onClick()} className={`carousel-btn cursor-pointer p-4 bg-neutral-300 hover:bg-neutral-600 transition-all cursor-poiter absolute z-10 rounded-full py-6 px-7  top-1/2 ${direction === 'prev' ? "left-12" : "right-12"}`}>
        { direction === "prev" 
            ? <FontAwesomeIcon icon={faChevronCircleLeft} />
            : <FontAwesomeIcon icon={faChevronCircleRight} />
        }
    </div>
  )
}

export default Button
