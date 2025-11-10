import React, { use, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { ToastContainer, toast } from 'react-toastify';

const ProfileForm = () => {
    const { user, setUser } = use(AuthContext)
    const [name, setName] = useState(user?.displayName || '');
    const [photo, setPhoto] = useState(user?.photoURL || '');
    

    const handleUpdate = (e) => {
        e.preventDefault()
        setUser({
            displayName :name,
            photoURL : photo
        })
        toast("Profile updated successfully!")
    }

    return (

        <div className="flex justify-center items-center w-full">
            <form
                onSubmit={handleUpdate}
                className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5"
            >
                <div className="card-body">
                    <h2 className="text-2xl font-semibold text-center mb-4">
                        Update Profile
                    </h2>

                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Name"
                        />

                        <label className="label">Photo URL</label>
                        <input
                            type="text"
                            className="input"
                            value={photo}
                            onChange={(e) => setPhoto(e.target.value)}
                            placeholder="Photo URL"
                        />

                        <button
                            type="submit"
                            className="btn btn-primary mt-5 w-full shadow-md hover:scale-105 transition-transform"
                        >
                            Save Changes
                        </button>
                    </fieldset>

                    <Link
                        to="/profile"
                        className="btn btn-neutral w-full mt-3 shadow-md"
                    >
                        Back to Profile
                    </Link>
                </div>
            </form>
            <ToastContainer />
        </div>

    );
};

export default ProfileForm;