import React, { Suspense } from 'react';
import CategoryToys from '../Pages/CategoryToys';
import Categories from './Categories';

const LeftSide = () => {
    return (
        <div>
            <Suspense>
                <Categories></Categories>
            </Suspense>
        </div>
    );
};

export default LeftSide;