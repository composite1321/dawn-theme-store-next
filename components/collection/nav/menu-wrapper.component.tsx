import React from 'react'

interface MenuWrapperProps{
    children:React.ReactNode
}
const MenuWrapper:React.FC<MenuWrapperProps> = ({children}) => {
  return (
    <div className="collection-nav-menu-wrapper relative top-0 left-0">{children}</div>

  )
}

export default MenuWrapper
