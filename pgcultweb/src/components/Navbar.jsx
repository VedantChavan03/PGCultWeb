import React from "react";

const Navbar = () => {
    return (
        <nav className="bg-gray-900 shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="flex flex-row items-center justify-between gap-4">

                    {/* Left Section */}
                    <div className="flex items-center gap-3">
                        <img
                            src="/src/assets/icc_logo_bg.png"
                            alt="ICC Logo"
                            className="h-10 sm:h-14 w-auto"
                        />
                        <img
                            src="/src/assets/pgcult-logo-bg.png"
                            alt="PGCult Logo"
                            className="h-10 sm:h-14 w-auto"
                        />
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-4 sm:gap-6 text-white font-medium text-sm sm:text-base">
                        <a href="#" className="hover:text-blue-400 transition">Home</a>
                        <a href="#" className="hover:text-blue-400 transition">Team</a>
                        <a href="#" className="hover:text-blue-400 transition">Contact</a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;