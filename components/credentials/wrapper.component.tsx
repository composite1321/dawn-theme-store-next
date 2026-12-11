import React from 'react'

interface WrapperProps{
    children:React.ReactNode
}
const Wrapper:React.FC<WrapperProps> = ({children}) => {
  return (
    <div className='credentials-wrapper xl:w-1/3 mx-auto'>
      {children}
    </div>
  )
}

export default Wrapper
