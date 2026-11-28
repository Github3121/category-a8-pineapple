import Image from 'next/image';
import Link from 'next/link';

const AnimalCard = ({ animal }) => {
    return (
        <article className="flex h-full w-full max-w-[360px] flex-col rounded-[9px] border border-[#d2dac8] bg-white p-[9px] shadow-sm">
            <div className="relative">
                <Image
                    alt={animal.name}
                    className="h-44 w-full rounded-[5px] object-cover sm:h-[182px]"
                    height={350}
                    src={animal.image || '/blur.png'}
                    unoptimized
                    width={500}
                />

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-[#0d3c2e]">
                    {animal.category}
                </span>

                <div className="absolute -bottom-3 left-1 h-[80px] w-[145px]">
                    <Image
                        alt=""
                        className="object-contain"
                        fill
                        src="/pricetag.png"
                    />
                    <span aria-hidden="true" className="absolute bottom-[16px] left-[40px] -rotate-[5deg] text-[18px] font-bold text-white">
                        ৳{animal.price.toLocaleString('en-BD')}
                    </span>
                </div>
            </div>

            <div className="flex flex-1 flex-col px-[10px] pt-[23px] pb-[1px]">
                <h3 className="text-[18px] font-bold leading-6 text-[#14211c] sm:text-[20px] sm:leading-[26px]">
                    {animal.name}
                </h3>

                <p className="mt-[2px] text-[13px] text-[#506156]">
                    {animal.breed}, {animal.location}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-[11px] leading-[15px] text-[#506156]">
                            Weight
                        </p>
                        <p className="text-[14px] font-bold leading-[18px] text-[#14211c]">
                            {animal.weight} kg
                        </p>
                    </div>

                    <div>
                        <p className="text-[11px] leading-[15px] text-[#506156]">
                            Age
                        </p>
                        <p className="text-[14px] font-bold leading-[18px] text-[#14211c]">
                            {animal.age} {Number(animal.age) === 1 ? 'year' : 'years'}
                        </p>
                    </div>
                </div>

                    <Link
                    href={`/details-page/${animal?.id}`}
                    className="mt-4 flex h-[40px] w-full items-center justify-center rounded-[6px] bg-[#0c3c2e] text-[14px] font-bold text-white transition-colors hover:bg-[#165440]"
                >
                    View details
                </Link>
            </div>
        </article>
    );
};

export default AnimalCard;