import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch("/ToysData.json").then((res) => res.json());

const Categories = () => {

    const categories = use(categoryPromise)
    return (
        <div>
            <h2 className="font-bold">All Categories ({categories.length}) </h2>
            <div className="grid grid-cols-1 mt-5 gap-3">
                {categories.map((category) => (
                    <NavLink
                        key={category.toyId}
                        className={
                            "btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-gray-500"
                        }
                        to={`/category/${category.categoryId}`}
                    >
                        {category.toyName}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Categories;