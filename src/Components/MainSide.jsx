import React from "react";
import { useLoaderData } from "react-router";
import ToyCard from "./ToyCard";

const MainSide = () => {
    const toys = useLoaderData();
    const popularToys = [...toys].sort((a,b)=>b.rating-a.rating).slice(0,6)

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-3">Popular Toys</h2>
            <div className="bg-base-200 p-3 rounded-md text-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
                {popularToys.map((toy) => (
                    <ToyCard key={toy.toyId} toy={toy}></ToyCard>
                ))}
            </div>
        </div>
    );
};

export default MainSide;
