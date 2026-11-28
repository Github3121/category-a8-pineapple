'use client';
import AnimalCard from '@/components/AnimalCard';
import { animalData } from '@/lib/getData';
import Link from 'next/link';
import { useMemo, useState } from 'react';

const AllAnimalsPage = () => {
    const [selectedSort, setSelectedSort] = useState('default');
    const sortedData = useMemo(() => {
        if (selectedSort === 'low-to-high') {
            return [...animalData].sort((a, b) => a.price - b.price);
        }

        if (selectedSort === 'high-to-low') {
            return [...animalData].sort((a, b) => b.price - a.price);
        }

        return animalData;
    }, [selectedSort]);

    return (
        <div className='min-h-screen border-b border-dashed border-gray-500 bg-[#EEF1E8] px-4 py-24 sm:px-8 sm:py-28 lg:px-12'>
            <div className='mx-auto flex w-full max-w-[1440px] flex-col gap-y-8 sm:gap-y-10'>
                <div className='space-y-2 sm:space-y-3'>
                    <p className='text-sm text-[#5B685F] sm:text-base'><Link className='underline' href={'/'}>Home</Link> / All animals</p>
                    <h1 className='text-3xl font-bold sm:text-4xl'>All animals</h1>
                    <p className='text-sm text-[#5B685F] sm:text-base'>Browse healthy cows and goats from farms across Bangladesh.</p>
                </div>
                <div className='flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:text-base'>
                    <p className='font-bold'>Showing {animalData.length} animals</p>
                    <label className='flex items-center gap-2 font-medium' htmlFor='animal-sort'>
                        <span className='font-bold'>Sort by price:</span>
                        <select id='animal-sort' value={selectedSort} onChange={(e) => setSelectedSort(e.target.value)} className='select select-sm min-h-10 appearance-none border-[#D2D9CA] bg-white sm:select-md'>
                            <option value='default'>Default</option>
                            <option value='low-to-high'>Low to High</option>
                            <option value='high-to-low'>High to Low</option>
                        </select>
                    </label>
                </div>
                {sortedData.length > 0 ? (
                    <div className='grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4'>
                        {sortedData.map((animal) => <AnimalCard key={animal.id} animal={animal} />)}
                    </div>
                ) : (
                    <p className='text-[#5B685F]'>No animals are available right now.</p>
                )}
            </div>
        </div>
    );
};

export default AllAnimalsPage;