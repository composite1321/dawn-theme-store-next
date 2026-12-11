import React from 'react'

interface TitleProps{
    title:string;
}
const Title:React.FC<TitleProps> = ({title}) => {
  return (
    <h1 className='article-content-title css-text-desktop-h0'>{title}</h1>
  )
}

export default Title
