import Link from 'next/link';
import { animalData } from '@/lib/getData';
import AnimalCard from './AnimalCard';

const featuredAnimals = [...animalData]
    .sort((first, second) => first.price - second.price)
    .slice(0, 4);

const Featured = () => (
    <section className='bg-[#EEF1E8] px-4 py-12 sm:px-8 sm:py-16 lg:px-15'>
        <div className='mx-auto flex max-w-[1440px] flex-col gap-8'>
            <div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
                <div>
                    <h2 className='text-3xl font-bold sm:text-4xl lg:text-[53px]'>Featured animals</h2>
                    <p className='mt-2 text-base text-[#5B685F] sm:text-lg'>Four healthy picks ready to book this week.</p>
                </div>
                <Link className='font-semibold text-[#0B3D2E] underline' href='/all-animals'>
                    View all animals
                </Link>
            </div>
            {featuredAnimals.length > 0 ? (
                <div className='grid justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4'>
                    {featuredAnimals.map((animal) => (
                        <AnimalCard animal={animal} key={animal.id} />
                    ))}
                </div>
            ) : (
                <p className='text-[#5B685F]'>No animals are available right now.</p>
            )}
        </div>
    </section>
);

export default Featured;
