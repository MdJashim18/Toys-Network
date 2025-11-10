import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import Loading from './Loading';

const ProfileName = () => {
    const { user } = useContext(AuthContext);

    
    if (!user) {
        return <Loading></Loading>
    }

    const { displayName, email } = user;

    return (
        <div className="">

            <h2 className="text-2xl font-semibold text-gray-500">
                {displayName}
            </h2>

            <p className="text-lg text-gray-500 mb-4">{email}</p>

            <Link
                to="/profile/form"
                className="btn btn-primary w-32 rounded-full font-medium shadow-md hover:scale-105 transition-transform duration-300"
            >
                Update
            </Link>
        </div>
    );
};

export default ProfileName;
