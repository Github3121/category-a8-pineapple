import Image from 'next/image';

const BreedsCard = ({ name, description }) => (
    <article className='flex min-w-0 flex-col gap-2'>
        <Image
            alt=''
            aria-hidden='true'
            className='h-20 w-20 rounded-full object-cover sm:h-28 sm:w-28'
            height={112}
            src='/blur.png'
            width={112}
        />
        <h3 className='text-lg font-bold sm:text-xl'>{name}</h3>
        <p className='text-sm text-[#5B685F] sm:text-base'>{description}</p>
    </article>
);

export default BreedsCard;
