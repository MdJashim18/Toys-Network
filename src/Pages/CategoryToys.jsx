import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import CategoryWiseToys from '../Components/CategoryWiseToys';

const CategoryToys = () => {
    const { id } = useParams()
    const ToyData = useLoaderData()

    

    const [categoryToys, setCategoryToys] = useState([])


    useEffect(() => {

        const filteredNews = ToyData.filter((toy) => toy.categoryId == id);
        setCategoryToys(filteredNews);

    }, [id, ToyData]);

    return (
        <div>
            <h2 className="font-bold mb-5">
                Total <span className="text-secondary">{categoryToys.length}</span> Toys
                Found
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {categoryToys.map((toys) => (
                    <CategoryWiseToys key={toys.toyId} toys={toys}></CategoryWiseToys>
                ))}
            </div>
        </div>
    );
};

export default CategoryToys;