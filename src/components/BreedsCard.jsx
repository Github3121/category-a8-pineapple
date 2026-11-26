import Image from 'next/image';
import React from 'react';

const BreedsCard = () => {
    return (
        <div className='flex flex-col gap-2'>
            <div className=''><Image className='rounded-full w-30' src={'/blur.png'} alt='blur.png' width={500} height={0} /></div>
            <h4 className='text-[29.3326px] font-bold'>Local Deshi</h4>
            <p className='text-[21.3328px] text-[#5B685F]'>Hardy and affordable,<br />200 to 300 kg</p>
        </div>
    );
};

export default BreedsCard;