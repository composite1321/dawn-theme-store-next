import React, { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import * as ApiActions from '@/controller/action-creators/api.action-creators'
import { useDispatch } from 'react-redux'
import { bindActionCreators } from 'redux'
import { handleMenu } from '@/lib/handleMenu'

interface NavProps{
  jwt:string | null;
}
const Nav:React.FC<NavProps> = ({jwt}) => {

  const dispatch = useDispatch()
  const APIActions = bindActionCreators(ApiActions,dispatch)
  const  menuBagsRef = useRef<HTMLDivElement | null>(null)
  const  menuShoesRef = useRef<HTMLDivElement | null>(null)

  return (
    <div className="nav border-b-1 border-neutral-200 py-[20px] px-[80px] flex justify-between items-center">
      <div className="nav-column flex">
        <Image className='mr-12' src="/assets/main-logo.png" width={100} height={80} alt='logo' />
        <div className="nav-links flex gap-5">
          <div className="nav-menu-wapper relative top-0 left-0">
            <Link onClick={()=>handleMenu(menuBagsRef.current)} href="#" className="border-0 outline-none flex w-[80px] justify-between items-center">
               Bags
              <FontAwesomeIcon icon={faChevronDown} />
            </Link>
            <div ref={menuBagsRef} className="nav-menu hidden  min-w-max z-10 p-2 bg-white absolute top-14 left-1/2 -translate-x-1/2">
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 1</Link>
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 2</Link>
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 3</Link>
            </div>    
          </div>
          <div className="nav-menu-wrapper w-[100%] bg-white relative top-0 left-0">
            <Link onClick={()=>handleMenu(menuShoesRef.current)} href="#" className="border-0 outline-none flex w-[80px] justify-between items-center">
               Shoes
              <FontAwesomeIcon icon={faChevronDown} />
            </Link>
            <div ref={menuShoesRef} className="nav-menu  hidden p-2 absolute w-max bg-white z-10 top-14 left-1/2 -translate-x-1/2">
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 1</Link>
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 2</Link>
              <Link className='css-text-body-1 px-6 py-2 block hover:bg-neutral-300' href="/products">Item 3</Link>
            </div>
          </div>
          <Link href="#">
             Lookbook
          </Link>
        </div>
      </div>
      <div className="nav-column min-w-max flex gap-5">
        <Image className='nav-menu-link cursor-pointer min-w-[25px] max-h-[25px]' src="/assets/magnifer-icon.png" alt='icon' width={20} height={20} />
        <Image className='nav-menu-link cursor-pointer min-w-[25px] max-h-[25px]' src="/assets/profile-icon.png" alt='icon' width={20} height={20} />
        <Image className='nav-menu-link cursor-pointer min-w-[25px] max-h-[25px]' src="/assets/cart-icon.png" alt='icon' width={20} height={20} />
        {!jwt 
          ? <Link href="/login" className='hover:underline font-bold css-text-body-1'>Login</Link>
          : <Link href="#" onClick={()=>APIActions.logout()} className='font-bold css-text-body-1 hover:underline'>Logout</Link>
        }
      </div>
    </div>
  )
}

export default Nav
