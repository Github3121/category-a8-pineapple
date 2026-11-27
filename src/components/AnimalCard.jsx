import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const AnimalCard = ({mulNum}) => {
    return (

        <div className="w-[284px] rounded-[9px] border border-[#d2dac8] bg-white p-[9px] shadow-sm ">

            {/* Animal Image */}
            <div className="relative">
                <Image
                    className="h-[182px] w-full rounded-[5px] object-cover"
                    src="https://images.unsplash.com/photo-1598715685267-0f45367d8071"
                    width={500}
                    height={350}
                    alt="Jamunapari Goat"
                />

                {/* Category Badge */}
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-[#0d3c2e]">
                    Small animal
                </span>

                {/* Price Tag */}
                <div className="absolute -bottom-3 left-1 h-[80px] w-[145px]">
                    <Image
                        src="/pricetag.png"
                        fill
                        className="object-contain"
                        alt="Price tag"
                    />
                    <span className="absolute bottom-[17px] left-[51px] -rotate-[5deg] text-[18px] font-bold text-white">
                        ৳{45000 * mulNum}
                    </span>
                </div>
            </div>

            {/* Animal Information */}
            <div className="px-[10px] pt-[23px] pb-[1px]">
                <h3 className="text-[20px] font-bold leading-[26px] text-[#14211c]">
                    Jamunapari Goat
                </h3>

                <p className="mt-[2px] text-[13px] text-[#506156]">
                    Jamunapari, Dhaka
                </p>

                {/* Weight & Age */}
                <div className="mt-3 flex items-center gap-[58px]">
                    <div>
                        <p className="text-[11px] leading-[15px] text-[#506156]">
                            Weight
                        </p>
                        <p className="text-[14px] font-bold leading-[18px] text-[#14211c]">
                            38 kg
                        </p>
                    </div>

                    <div>
                        <p className="text-[11px] leading-[15px] text-[#506156]">
                            Age
                        </p>
                        <p className="text-[14px] font-bold leading-[18px] text-[#14211c]">
                            2 years
                        </p>
                    </div>
                </div>

                {/* View Details Button */}
                <Link
                    href="/"
                    className="mt-[11px] flex h-[35px] w-full items-center justify-center rounded-[6px] bg-[#0c3c2e] text-[14px] font-bold text-white transition-colors hover:bg-[#165440]"
                >
                    View details
                </Link>
            </div>
        </div>

    );
};

export default AnimalCard;