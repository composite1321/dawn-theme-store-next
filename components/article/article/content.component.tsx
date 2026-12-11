import React from 'react'

interface ContentProps{
    content:string[];
}
const Content:React.FC<ContentProps> = ({content}) => {
  return (
    <div className='article-content'>
      {content && content.map((p:string) =><p key={`article-content-key-${p}`} className='my-8'>{p}</p>)}
    </div>
  )
}

export default Content
