import AnimalCard from '@/components/AnimalCard';
import Link from 'next/link';
import React from 'react';

const AllAnimalsPage = () => {
    const counterArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    return (
        <div className='bg-[#EEF1E8] flex flex-col justify-between gap-y-10 py-25 px-15 border-b border-dashed border-gray-500 min-h-screen'>
            <div className='space-y-3'>
                <p className='text-[#5B685F]'><Link className='underline' href={'/'}>Home</Link> / All animals</p>
                <h1 className='text-4xl font-bold'>All animals</h1>
                <p className='text-[#5B685F]'>Browse healthy cows and goats from farms across Bangladesh.</p>
            </div>
            <div className='flex justify-between items-center'>
                <p>Showing {counterArray.length} animals</p>
                <p>Sort By Price: <select defaultValue="Default" className="select appearance-none">
                    <option>Default</option>
                    <option>Low to High</option>
                    <option>High to Low</option>
                </select></p>
            </div>
            <div className='flex justify-center items-center'>
                <div className='grid grid-cols-5 gap-10'>
                    {counterArray.map((_, index) => <AnimalCard key={index} mulNum={index + 1} />)}
                </div>
            </div>
        </div>
    );
};

export default AllAnimalsPage;