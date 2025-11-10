import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const CategoryWiseToys = ({ toys }) => {
    return (
        <div className="w-full md:max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col transform transition-transform duration-300 hover:shadow-2xl border border-transparent hover:border-gradient-to-r hover:from-[#632EE3] hover:to-[#9F62F2]">
            
           
            <div className="overflow-hidden rounded-t-2xl">
                <img
                    src={toys.pictureURL}
                    alt={toys.toyName}
                    className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
                />
            </div>

           
            <div className="p-5 flex flex-col flex-grow space-y-2">
                <h3 className="text-xl font-bold text-[#632EE3]">{toys.toyName}</h3>
                <div className="flex justify-between items-center">
                    <p className="text-yellow-500 font-semibold flex items-center"><FaStar/> {toys.rating}</p>
                    <p className="text-gray-500 text-sm">Quantity: {toys.availableQuantity}</p>
                </div>
                <p className="text-green-600 font-bold text-lg">${toys.price}</p>

                
                <div className="mt-auto">
                    <Link
                        to={`/toyDetails/${toys.toyId}`}
                        className="block w-full text-center py-2 mt-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold rounded-lg shadow-md hover:shadow-xl transition-all"
                    >
                        View More
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CategoryWiseToys;
