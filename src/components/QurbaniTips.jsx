import React from 'react';

const QurbaniTips = () => {
    return (
        <div className='flex flex-col justify-between gap-y-10 bg-white p-15'>
            <div>
                <h1 className='text-[53.332px] font-bold'>Qurbani tips</h1>
                <p className='text-[22.6661px] text-[#5B685F]'>Simple checks that save trouble on Eid day.</p>
            </div>
            <div className='flex justify-between'>
                <div className='flex flex-col gap-2'>
                    <div className='bg-[#C99A2E] w-14 h-1.5 rounded-xl'></div>
                    <h4 className='text-[29.3326px] font-bold'>Check age before you buy</h4>
                    <p className='text-[21.3328px] text-[#5B685F]'>Cattle should be at least two years old,<br />goats and sheep at least one year.</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <div className='bg-[#C99A2E] w-14 h-1.5 rounded-xl'></div>
                    <h4 className='text-[29.3326px] font-bold'>Inspect the animal in person</h4>
                    <p className='text-[21.3328px] text-[#5B685F]'>Look for bright eyes, steady walking<br />and a normal appetite.</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <div className='bg-[#C99A2E] w-14 h-1.5 rounded-xl'></div>
                    <h4 className='text-[29.3326px] font-bold'>Plan care until Eid</h4>
                    <p className='text-[21.3328px] text-[#5B685F]'>Give clean water, fresh fodder and shade.<br />Avoid moving animals in midday heat.</p>
                </div>
            </div>
        </div>
    );
};

export default QurbaniTips;