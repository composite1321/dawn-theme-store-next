import React from 'react'

interface InfoProps{
  pattern:string;
  len:number;
}
const Info:React.FC<InfoProps> = ({pattern,len}) => {
  return (
    <div className='search-info p-2 text-center my-4'>
      {len > 0 && <div>{len} items found for {pattern}</div>}
    </div>
  )
}

export default Info
