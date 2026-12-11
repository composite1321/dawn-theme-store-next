import React from 'react'

const Form = () => {
  return (
    <form className='w-[80%] mx-auto'>
      <div className="credentials-form-field mx-auto w-[100%] p-2">
        <label className='block mb-2' htmlFor="">Email:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Password:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <button className="block mx-auto w-[97.8%] my-4 p-2 bg-neutral-700 hover:bg-neutral-900 rounded-md  transition-all text-white font-bold">Login</button>
    </form>
  )
}

export default Form
