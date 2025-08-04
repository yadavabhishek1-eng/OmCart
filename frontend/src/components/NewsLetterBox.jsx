import React from 'react'

const NewsLetterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();

    }

    return (
        <div className='text-centre'>
            <p className='text-2xl font-medium text-gray-800'>Subscribe Now and get 20% OFF</p>
            <p className='text-gray-400 mt-3'>
                Don’t miss out on exclusive deals and early access to our latest collections. Subscribe now to join the OmCart community and enjoy a seamless shopping experience tailored just for you. Whether you're looking for fashion trends, home essentials, or tech gadgets, we’ve got you covered — plus, enjoy 20% OFF your first purchase!
            </p>
            <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' >
                <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email ' required />
                <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
            </form>
        </div>
    )
}

export default NewsLetterBox
