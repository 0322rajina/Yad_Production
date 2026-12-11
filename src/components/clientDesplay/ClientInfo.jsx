import React from 'react'
import{Link}  from 'react-router-dom'

const ClientInfo = () => {
    return (
        <div> <div className="grid h-400px  text-center bg-white w-full mx-auto font-sans text-white">
            {/* Title */}
            <h2 className="text-5xl mt-10 text-gray-800 font-bold uppercase mb-6">Our Clients</h2>

            {/* Box with dashed borders */}
            <div className='bg-[#333333] py-3 '>
                <div className=" py-20 px-10 flex flex-wrap justify-center items-center gap-30">
                    <div className="text-white text-8xl font-extrabold hover:scale-095 transition text-gray-500">
                        Partner With...
                    </div>

                    {/* <div className="w-24 h-14 bg-gray-700 rounded-md flex justify-center items-center text-gray-400 text-sm">
                        Logo 2
                    </div>
                    <div className="w-24 h-14 bg-gray-700 rounded-md flex justify-center items-center text-gray-400 text-sm">
                        Logo 3
                    </div>
                    <div className="w-24 h-14 bg-gray-700 rounded-md flex justify-center items-center text-gray-400 text-sm">
                        Logo 4
                    </div> */}
            <Link
             to ='/DigitalClients'
             className=' text-white rounded-md hover:text-gray-500 transition'
            > View All Clients
            </Link>
                </div>
            </div>

        </div>
        </div>
        
    )
}

export default ClientInfo