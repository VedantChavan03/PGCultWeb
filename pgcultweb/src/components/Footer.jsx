import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6 sm:gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/src/assets/icc_logo_bg.png" alt="icc" className="h-12 w-auto md:h-auto" />
                        <img src="/src/assets/pgcult-logo-bg.png" alt="pgcult" className="h-12 w-auto md:h-auto" />
                    </div>
                    <div className="text-center sm:text-right text-sm sm:text-base">
                        <h3 className="text-lg font-semibold mb-2">Institute Cultural Council</h3>
                        <p>Email: icc@example.com</p>
                        <p>Phone: +91 9876543210</p>
                        <p>Address: IIT Bombay Campus, Mumbai</p>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-4 pt-4 text-center pb-2">
                    <p className="text-sm text-gray-400">
                        © 2026 Institute Cultural Council. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;