import Link from 'next/link';

export const metadata = {
    title: '404 - Page Not Found | QurbaniHat',
    description: 'This animal has wandered off. Browse QurbaniHat to find another one.',
};

export default function NotFound() {
    return (
        <section
            aria-labelledby='not-found-title'
            className='not-found-page flex min-h-screen items-center overflow-hidden bg-[#EEF1E8] px-5 py-16 text-[#17231F] sm:px-10 lg:px-12'
        >
            <div className='mx-auto grid w-full max-w-[1368px] items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]'>
                <div>
                    <p className='animate__animated animate__fadeInDown text-[8rem] font-extrabold leading-[0.8] tracking-[-0.08em] text-[#0B3D2E] sm:text-[12rem] lg:text-[17rem]'>
                        404
                    </p>
                    <h1 className='animate__animated animate__fadeInUp mt-8 text-3xl font-extrabold leading-tight sm:text-4xl'>
                        This animal has wandered off
                    </h1>
                    <p className='mt-4 max-w-xl text-base leading-7 text-[#5B685F] sm:text-lg'>
                        The page you are looking for does not exist or has moved.
                    </p>
                    <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                        <Link
                            className='inline-flex min-h-[68px] items-center justify-center rounded-lg bg-[#0B3D2E] px-10 text-base font-bold text-white transition-colors hover:bg-[#082F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]'
                            href='/'
                        >
                            Back to home
                        </Link>
                        <Link
                            className='inline-flex min-h-[68px] items-center justify-center rounded-lg border-2 border-[#0B3D2E] px-10 text-base font-bold text-[#0B3D2E] transition-colors hover:bg-[#0B3D2E]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]'
                            href='/animals'
                        >
                            See all animals
                        </Link>
                    </div>
                </div>

                <div aria-hidden='true' className='animate__animated animate__fadeInRight flex justify-center'>
                    <div className='relative aspect-[0.88] w-full max-w-[480px] rounded-t-[50%] border-4 border-[#D5DDCB]'>
                        <svg
                            className='absolute inset-0 h-full w-full'
                            fill='none'
                            viewBox='0 0 480 560'
                            xmlns='http://www.w3.org/2000/svg'
                        >
                            <path
                                d='M195 282C166 265 169 228 194 210'
                                stroke='#C99A2E'
                                strokeLinecap='round'
                                strokeWidth='5'
                            />
                            <path d='M218 253L326 244L332 305L222 314L196 284L218 253Z' fill='#C92532' />
                            <circle cx='220' cy='284' r='5.5' fill='white' />
                            <text
                                fill='white'
                                fontFamily='Arial, sans-serif'
                                fontSize='25'
                                fontWeight='700'
                                textAnchor='middle'
                                x='284'
                                y='292'
                            >
                                ?
                            </text>
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
