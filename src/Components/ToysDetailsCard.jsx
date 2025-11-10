import React, { use } from 'react';
import { Link } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import { AuthContext } from '../Provider/AuthProvider';

const ToysDetailsCard = ({ toys }) => {
    const {user} = use(AuthContext)
    const handleTryNow = (e) => {
        e.preventDefault();
        toast.success("You have successfully tried this toy!");
        e.target.reset();
    };
    return (
        <div>
            <div className="max-w-6xl mx-auto p-6 bg-base-200 rounded-2xl shadow-lg my-10">
                <div className="flex flex-col md:flex-row items-center gap-8">

                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src={toys.pictureURL}
                            alt={toys.toyName}
                            className="rounded-2xl w-full md:w-[90%] object-cover shadow-md"
                        />
                    </div>

                    <div className="w-full md:w-1/2 space-y-4">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">{toys.toyName}</h2>
                        <p className="text-lg text-gray-600">
                            <span className='font-bold '>Subcategory:</span> {toys.subCategory}
                        </p>

                        <div className="text-gray-700 space-y-2">
                            <p>
                                <span className="font-semibold"><span className='font-bold'>Seller:</span> </span> {toys.sellerName}
                            </p>
                            <p>
                                <span className="font-semibold"><span className='font-bold'>Email:</span> </span> {toys.sellerEmail}
                            </p>
                            <p>
                                <span className="font-semibold"><span className='font-bold'>Price:</span> </span> ${toys.price}
                            </p>
                            <p>
                                <span className="font-semibold"><span className='font-bold'>Rating:</span> </span>  {toys.rating}
                            </p>
                            <p>
                                <span className="font-semibold"><span className='font-bold'>Available Quantity:</span> </span>{" "}
                                {toys.availableQuantity}
                            </p>
                        </div>

                        <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white mt-4">Buy Now</button>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="mt-6">
                    <p className="text-gray-600 leading-relaxed text-justify">
                        {toys.description}
                    </p>
                </div>
                <div className="mt-10 bg-white p-6 rounded-xl shadow-inner w-full md:w-6/12 mx-auto">
                    <h3 className="text-xl text-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-semibold text-primary mb-4">Try Now Form!</h3>
                    <form onSubmit={handleTryNow} className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            defaultValue={user?.displayName}
                            placeholder="Your Name"
                            className="input input-bordered w-full"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            defaultValue={user?.email}
                            placeholder="Your Email"
                            className="input input-bordered w-full"
                            required
                        />
                        <button type="submit" className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white w-full">
                            Try Now
                        </button>
                    </form>
                </div>
                <Link to="/" className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white mt-4'>Back to home </Link>
            </div>
            <ToastContainer />
        </div>
    );
};

export default ToysDetailsCard;