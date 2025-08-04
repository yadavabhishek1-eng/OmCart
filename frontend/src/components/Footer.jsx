import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div>
                    <img src={assets.logo} className='mb-5 w-32' alt="OmCart Logo" />
                    <p className='w-full md:w-2/3 text-gray-600'>
                        OmCart — Shop Smart, Live Better.
                        We bring you quality, variety, and convenience all in one place. Trusted brands, secure checkout, and fast delivery — everything you need for a smarter shopping experience.
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-blue-600'>
                        <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
                        <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
                        <li><Link to="/orders" className="hover:text-blue-600">Delivery</Link></li>

                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+91 871-727-6876</li>
                        <li>contact2OmCart@gmail.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className='py-5 text-sm text-center'>© Copyright 2025 @OmCart.com — All Rights Reserved</p>
            </div>
        </div>
    )
}

export default Footer
