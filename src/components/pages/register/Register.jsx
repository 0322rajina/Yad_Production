import React from 'react'

function Register(){
    return(
        <div className='min-h-screen flex items-center justify-center bg-gray-100 text-black'>
            <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md'>
                <h1 className='text-3xl font-bold text-center mb-6'>
                    Create Account</h1>

                <form className='flex flex-col gap-4'>
                    <input
                    type='text'
                    placeholder='Full Name'
                    className='border p-3 rounded-md outline-none'
                    />
                    <input
                    type='email'
                    placeholder='Email Address'
                    className='border p-3 rounded-md outline-none'
                    />
                    <input
                    type='password'
                    placeholder='Password'
                    className='border p-3 rounded-md outline-none'
                    />
                    <button
                    type='submit'
                    className='bg-black text-white py-3 rounded-md hover:bg-gray-700 transition'>Register</button>
                </form>
            </div>
        </div>
    )
}
export default Register
