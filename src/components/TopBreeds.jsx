import BreedsCard from './BreedsCard';

const breeds = [
    { name: 'Local Deshi', description: 'Hardy and affordable, raised locally.' },
    { name: 'Sahiwal', description: 'A strong breed known for its calm nature.' },
    { name: 'Black Bengal', description: 'A popular, locally adapted goat breed.' },
    { name: 'Jamuna Pari', description: 'A large breed with a gentle temperament.' },
];

const TopBreeds = () => (
    <section className='bg-[#EEF1E8] px-4 py-12 sm:px-8 sm:py-16 lg:px-15'>
        <div className='mx-auto flex max-w-[1440px] flex-col gap-8'>
            <div>
                <h2 className='text-3xl font-bold sm:text-4xl lg:text-[53px]'>Top breeds</h2>
                <p className='mt-2 text-base text-[#5B685F] sm:text-lg'>What buyers in Bangladesh ask for most.</p>
            </div>
            <div className='grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8 lg:gap-12'>
                {breeds.map((breed) => <BreedsCard key={breed.name} {...breed} />)}
            </div>
        </div>
    </section>
);

export default TopBreeds;
