import React from "react";
import { FaFacebook, FaTwitter, FaHeart, FaGithub } from "react-icons/fa";
import { FaSquareInstagram, FaArrowUp } from "react-icons/fa6";

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gradient-to-br from-base-200 to-base-300 text-base-content relative">
            
            <div className="h-1 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] "></div>
            
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                ToyVerse
                            </h2>
                        </div>
                        <p className="text-sm opacity-80 leading-relaxed">
                            Explore a universe of creative and fun toys! Our mission is to inspire imagination, 
                            creativity, and learning in every child through our carefully curated collection.
                        </p>
                        <div className="flex items-center gap-1 text-xs opacity-60">
                            <span>Made with</span>
                            <FaHeart className="text-red-500 animate-pulse" />
                            <span>for happy children</span>
                        </div>
                    </div>

                    
                    <div>
                        <h3 className="font-bold text-lg mb-4 relative inline-block">
                            Quick Links
                            <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-primary"></div>
                        </h3>
                        <ul className="space-y-3">
                            {['Home', 'Shop', 'Categories', 'Contact'].map((link) => (
                                <li key={link}>
                                    <a 
                                        href={`/${link.toLowerCase()}`} 
                                        className="link link-hover transition-all duration-300 hover:translate-x-1 hover:text-primary flex items-center gap-1 group"
                                    >
                                        <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="font-bold text-lg mb-4 relative inline-block">
                            Legal
                            <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-secondary"></div>
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Terms & Conditions', path: '/terms' },
                                { name: 'Privacy Policy', path: '/privacy' },
                                { name: 'FAQ', path: '/faq' },
                                { name: 'Returns & Refunds', path: '/returns' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <a 
                                        href={item.path} 
                                        className="link link-hover transition-all duration-300 hover:translate-x-1 hover:text-secondary flex items-center gap-1 group"
                                    >
                                        <span className="w-1 h-1 bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                   
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg mb-4 relative inline-block">
                            Follow Us
                            <div className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-accent"></div>
                        </h3>
                        
                        <div className="flex gap-4">
                            {[
                                { icon: FaFacebook, color: 'text-blue-600', label: 'Facebook' },
                                { icon: FaGithub, color: 'text-blue-400', label: 'Twitter' },
                                { icon: FaSquareInstagram, color: 'text-pink-600', label: 'Instagram' }
                            ].map((social) => (
                                <a 
                                    key={social.label}
                                    href="#" 
                                    aria-label={social.label}
                                    className={`p-3 rounded-xl bg-base-100 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${social.color} hover:scale-110`}
                                >
                                    <social.icon className="text-xl" />
                                </a>
                            ))}
                        </div>

                        <div className="space-y-2 text-sm">
                            <p className="font-semibold">Contact Info</p>
                            <p className="opacity-80">support@toyverse.com</p>
                            <p className="opacity-80">+1992-578305-TOYS</p>
                        </div>
                    </div>
                </div>

               
            </div>

           
            <button 
                onClick={scrollToTop}
                className="absolute top-4 right-4 btn btn-circle btn-primary btn-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                aria-label="Scroll to top"
            >
                <FaArrowUp />
            </button>
        </footer>
    );
};

export default Footer;