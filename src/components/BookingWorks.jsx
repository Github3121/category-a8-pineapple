import React from 'react';
import BookingWorksCard from './BookingWorksCard';

const BookingWorks = () => {
    const counterArray = [1, 2, 3];
    return (
        <div id='bookingworks' className='flex flex-col justify-between gap-y-10 bg-[#0B3D2E] p-15 border-b border-dashed border-gray-500'>
            <div className='flex justify-between items-center'>
                <h2 className='text-[53.332px] font-bold text-white'>How booking works</h2>
            </div>
            <div className='flex justify-between items-center gap-40 text-white'>
                {counterArray.map((_, index) => <BookingWorksCard key={index} listOfNum={index + 1} />)}
            </div>
        </div >
    );
};

export default BookingWorks;