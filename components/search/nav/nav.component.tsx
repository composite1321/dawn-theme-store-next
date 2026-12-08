import React from 'react'
import Header from './header.component'
import Form from './form.component'
import Info from './info.component'

interface NavProps{
  len:number;
  pattern:string;
  setPattern:(state:string) => any
}

const Nav:React.FC<NavProps> = ({len,pattern,setPattern}) => {
  return (
    <div>
      <Header />
      <Form 
        pattern={pattern} 
        setPattern={setPattern} 
      />
      <Info len={len} pattern={pattern} />
    </div>
  )
}

export default Nav
