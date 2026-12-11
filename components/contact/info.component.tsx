import React from 'react'

interface InfoProps{
    content:string[]
}
const Info:React.FC<InfoProps> = ({content}) => {
  return (  
    <div className='contact-info xl:my-[100px] xl:w-2/5 mx-auto'>
      <h1 className='css-text-desktop-h0 xl:mb-12'>Contact Us</h1>
      <h3 className="css-text-body-1 font-bold mb-6">Hours</h3>
      {content && content.map((p:string) => <p key={`contact-info-key-${p}`} className='my-4 css-text-body-1'>{p}</p>)}
    </div>
  )
}

export default Info
