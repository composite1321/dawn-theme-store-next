import React from 'react'

const Form = () => {
  return (
    <form className='credatials-form'>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Nickname:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div> 
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Email:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <div className='flex gap-1'>
         <div className="credentials-form-field p-2 w-[100%]">
          <label className='block mb-2' htmlFor="">Password:</label>
          <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
        </div>
         <div className="credentials-form-field p-2 w-[100%]">
          <label className='block mb-2' htmlFor="">Confirm Password:</label>
          <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
        </div>
      </div>
      <div className='flex gap-1'>
        <div className="credentials-form-field p-2 w-[100%]">
            <label className='block mb-2' htmlFor="">First Name:</label>
            <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
        </div>
        <div className="credentials-form-field p-2 w-[100%]">
            <label className='block mb-2' htmlFor="">Last Name:</label>
            <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
        </div>
      </div>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Address 1:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Address 2:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <div className='flex gap-1'>
       <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Country Code:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
       <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">State Code:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      </div>
      <div className='flex gap-1'>
       <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">City:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Zip:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      </div>
      <div className="credentials-form-field p-2 w-[100%]">
        <label className='block mb-2' htmlFor="">Phone:</label>
        <input type="text" className="w-[100%]  border-1 border-neutral-300 p-2 outline-none w-[100%]" />
      </div>
      <button className="block mx-auto w-[97.8%] my-4 p-2 bg-neutral-700 hover:bg-neutral-900 rounded-md font-bold text-white transition-all">Register</button>
    </form>
  )
}

export default Form
