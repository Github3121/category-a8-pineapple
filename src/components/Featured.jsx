import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import AnimalCard from './AnimalCard';

const Featured = async () => {
    const animalList = async () => {
        const res = await fetch('https://jsonkeeper.com/b/LPX7Q').then((res) => res.json());
        return res;
    }
    const animalData = await animalList();
    return (
        <div className='flex flex-col justify-between gap-y-10 bg-[#EEF1E8] p-15'>
            <div className='flex justify-between items-center'>
                <div>
                    <h2 className='text-[53.332px] font-bold'>Featured animals</h2>
                    <p className='text-[22.6661px] text-[#5B685F]'>Four healthy picks ready to book this week.</p>
                </div>
                <Link className='text-[#0B3D2E] text-[21.3328px] underline' href={'/all-animals'}>View all animals</Link>
            </div>
            <div className='flex justify-center items-center gap-20'>
                {animalData.toSorted((a, b) => a.price - b.price).slice(0, 4).map((res, index) => <AnimalCard animal={res} key={index} />)}
            </div>
        </div>
    );
};

export default Featured;