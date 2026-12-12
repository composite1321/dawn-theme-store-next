import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import * as ApiActions from '@/controller/action-creators/api.action-creators'
import { useDispatch } from 'react-redux'
import { bindActionCreators } from 'redux'

interface NavProps{
  jwt:string | null;
}
const Nav:React.FC<NavProps> = ({jwt}) => {

  const dispatch = useDispatch()
  const APIActions = bindActionCreators(ApiActions,dispatch)

  return (
    <div className="nav border-b-1 border-neutral-200 py-[20px] px-[80px] flex justify-between items-center">
      <div className="nav-column flex">
        <Image className='mr-12' src="/assets/main-logo.png" width={100} height={80} alt='logo' />
        <div className="nav-links flex gap-5">
          <Link href="#" className="flex w-[80px] justify-between items-center">
             Bags
            <FontAwesomeIcon icon={faChevronDown} />
          </Link>
          <Link href="#" className="flex w-[80px] justify-between items-center">
             Shoes
            <FontAwesomeIcon icon={faChevronDown} />
          </Link>
          <Link href="#">
             Lookbook
          </Link>
        </div>
      </div>
      <div className="nav-column flex gap-5">
        <Image src="/assets/magnifer-icon.png" alt='icon' width={20} height={20} />
        <Image src="/assets/profile-icon.png" alt='icon' width={20} height={20} />
        <Image src="/assets/cart-icon.png" alt='icon' width={20} height={20} />
        {!jwt 
          ? <Link href="/login" className='font-bold css-text-body-1'>Login</Link>
          : <Link href="#" onClick={()=>APIActions.logout()} className='font-bold css-text-body-1'>Logout</Link>
        }
      </div>
    </div>
  )
}

export default Nav
