import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import ToysDetailsCard from './ToysDetailsCard';
import Navbar from './Navbar';

const ToyDetails = () => {
    const data = useLoaderData()
    const {id} = useParams()
    const [toys,setToys] = useState([])
    

    useEffect(()=>{
        const toysDetails = data.find(singleToys=> singleToys.toyId==id);
        setToys(toysDetails)
    },[data,id])
    return (
        <div className='w-11/12 mx-auto'>
            <Navbar></Navbar>
            <ToysDetailsCard toys={toys}></ToysDetailsCard>
        </div>
    );
};

export default ToyDetails;