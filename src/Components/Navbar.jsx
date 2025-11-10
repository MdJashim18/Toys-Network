import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import userImg from "../assets/user.png";
 import { ToastContainer, toast } from 'react-toastify';

const Navbar = () => {
    const { user, LogOut } = use(AuthContext)
    const links = (<>
        <NavLink to="/" className="text-lg  m-2">Home</NavLink>
        <NavLink to="/profile" className="text-lg  m-2">My Profile</NavLink>
    </>)

    const handleLogOut = () => {
        LogOut().then(() => {
            toast("Wow Sign-out successful!");
        }).catch((error) => {
            console.log(error.message)
        });
    }
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="hidden md:inline-block btn btn-ghost text-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">Kids Toy Store</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <img className="w-12 rounded-full mr-3" title={user ? user.displayName : "No User"} src={`${user ? user.photoURL : userImg}`} alt="" />
                {
                    user ? <button onClick={handleLogOut} className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-10 ">Log Out</button> : <Link to="/auth/login" className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-10 ">Login</Link>
                }
            </div>
            <ToastContainer />
        </div>
    );
};

export default Navbar;