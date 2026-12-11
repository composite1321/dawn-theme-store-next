import React from 'react'

const Form = () => {
  return (
    <form className='xl:w-2/5 mx-auto'>
     <div className="contact-form-fields flex gap-1">
        <input className='w-[100%] border-1 border-neutral-300 p-2' type="text" placeholder='Enter Yout Name' />
        <input className='w-[100%] border-1 border-neutral-300 p-2' type="email" placeholder='Enter Your Email' />
     </div>
     <textarea className='w-[100%] border-1 border-neutral-300 p-2 my-2' name="" id="" rows={10} placeholder='Your Message'></textarea>
     <button className="w-[100%] p-2 cursor-pointer mb-[80px] bg-neutral-700 hover:bg-neutral-900 text-white">Send</button>
    </form>
  )
}

export default Form
