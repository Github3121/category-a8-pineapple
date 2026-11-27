import React from 'react';

const BookingWorksCard = ({listOfNum}) => {
    return (
        <div className='flex justify-start items-start gap-2'>
            <div className='text-[#C99A2E] p-2 px-3.5 rounded-full border-2 border-[#C99A2E] scale font-extrabold'>{listOfNum}</div>
            <div className='flex flex-col gap-2'>
                <h4 className='text-[29.3326px] font-bold'>Local Deshi</h4>
                <p className='text-[21.3328px] text-[#D5DBCB]'>Hardy and affordable,<br />200 to 300 kg</p>
            </div>
        </div>
    );
};

export default BookingWorksCard;