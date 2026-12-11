
import React from "react";
import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaYoutube
} from "react-icons/fa";

import logo from "../../assets/imgs/logo.png";

const Footer = () => {
    return (
        <footer className="w-full mt-20 bg-[#252525] text-white">

            {/* Main Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-10 px-10 md:px-20 py-14">

                {/* Navigation */}
                <nav className="flex flex-col items-center md:items-start gap-4">
                    <Link to="/" className="hover:text-gray-400">Home</Link>
                    <Link to="/about" className="hover:text-gray-400">About</Link>
                    <Link to="/services" className="hover:text-gray-400">Services</Link>
                    <Link to="/clientDesplay" className="hover:text-gray-400">Our Clients</Link>
                    <Link to="/contact" className="hover:text-gray-400">Contact</Link>
                </nav>

                {/* Logo */}
                <div className="flex justify-center">
                    <img
                        src={logo}
                        alt="YadProduction Logo"
                        className="w-36"
                    />
                </div>

                {/* Social Media */}
                <div className="flex justify-center md:justify-end gap-6 text-2xl">
                     <a
                   href="mailto:yaadproduction.np@gmail.com"
                  className="hover:underline"
                >
                  yaadproduction.np@gmail.com
               </a>
                    <a href="#" aria-label="Facebook" className="hover:text-blue-500">
                        <FaFacebookF />
                    </a>

                    <a href="#" aria-label="Instagram" className="hover:text-pink-500">
                        <FaYoutube />
                    </a>
                </div>

            </div>

            {/* Copyright */}
            <div className="border-t border-gray-600 mx-8 md:mx-16 py-6 text-center">
                <p className="text-sm text-gray-300">
                    © 2026 YadProduction. All Rights Reserved.
                </p>
            </div>

        </footer>
    );
};

export default Footer;
