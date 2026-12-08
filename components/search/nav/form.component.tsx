import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

interface FormProps{
  pattern:string;
  setPattern:(state:string) => any
}
const Form:React.FC<FormProps> = ({pattern,setPattern}) => {
  return (
    <div className='search-form-wrapper my-4 w-1/4 mx-auto'>
      <form action="">
        <div className="search-form-field border-1 border-neutral-300 flex items-center px-4 justify-between">
          <input type="text" className='w-[100%] p-2 border-0 outline-none' name="pattern" value={pattern} onChange={(e)=>setPattern(e.target.value)} />
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </div>
      </form>   
    </div>
  )
}

export default Form
