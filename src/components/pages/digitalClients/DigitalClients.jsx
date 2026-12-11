
import React from 'react'
import { Link } from 'react-router-dom'
import madhuban from '../../../assets/imgs/madhuban.png'

const DigitalClients = () => {
    return (
        <div className="min-h-screen bg-[#333333] text-white py-10">

            <div className="text-center w-full mx-auto">

                {/* Page Heading */}
                <h2 className="text-4xl md:text-5xl font-bold uppercase mb-10">
                    Digital Clients
                </h2>

                {/* Client Card */}
                <div className="bg-white text-black max-w-md mx-auto p-8 rounded-lg shadow-lg">

                    {/* Clickable Client Image */}
                    <Link to="/helppost">
                        <img
                            src={madhuban}
                            alt="Madhuban Logo"
                            className="mx-auto mb-6 w-40 h-40 object-contain cursor-pointer hover:scale-105 transition duration-300"
                        />
                    </Link>

                    {/* Client Description */}
                    <h3 className="text-2xl font-bold mb-4">
                        Madhuban
                    </h3>

                    <p className="text-gray-600 text-base mb-6">
                        Madhuban is a leading company in the industry,
                        known for its innovative solutions and commitment
                        to excellence. We are proud to have them as one
                        of our esteemed digital clients.
                    </p>

                    {/* Partner Button */}
                    <Link
                        to="/helppost"
                        className="inline-block bg-black text-white px-6 py-3 rounded-md font-bold hover:bg-gray-700 transition"
                    >
                        Partner With Us
                    </Link>

                </div>

            </div>
        </div>
    )
}

export default DigitalClients
