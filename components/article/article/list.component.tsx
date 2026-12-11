import React from 'react'

interface ListProps{
    content:string[];
}
const List:React.FC<ListProps> = ({content}) => {
  return (
    <div className='article-content-list'>
      <ul className='pl-8 my-4'>
        {content && content.map((l:string)=><li key={`article-content-list-key-${l}`}>{l}</li>)}
      </ul>
    </div>
  )
}

export default List
