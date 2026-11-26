import React from 'react';
import BreedsCard from './BreedsCard';

const TopBreeds = () => {
    const counterArray = [1, 2, 3, 4];
    return (
        <div className='flex flex-col justify-between gap-y-10 bg-[#EEF1E8] p-15'>
            <div className='flex justify-between items-center'>
                <div>
                    <h2 className='text-[53.332px] font-bold'>Top breeds</h2>
                    <p className='text-[22.6661px] text-[#5B685F]'>What buyers in Bangladesh ask for most.</p>
                </div>
            </div>
            <div className='flex justify-start items-center gap-40'>
                {counterArray.map((_, index) => <BreedsCard key={index} />)}
            </div>
        </div>
    );
};

export default TopBreeds;