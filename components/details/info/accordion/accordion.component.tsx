import React from 'react'
import Item from './item.component'

interface IItems{
  icon:any; 
  title:string;
  content:string;
}

interface AccordionProps{
  items:IItems[];
}
const Accordion:React.FC<AccordionProps> = ({items}) => {

  return (
    <div className='details-accordion'>
      {items && items.map((i:IItems) => <Item key={`accordion-item-key-${i}`} 
                                          icon={i.icon}
                                          title={i.title}
                                          content={i.content} 
                                        />)}
    </div>
  )
}

export default Accordion
