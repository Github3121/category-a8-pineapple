import BookingWorks from '@/components/BookingWorks';
import Featured from '@/components/Featured';
import QurbaniTips from '@/components/QurbaniTips';
import TopBreeds from '@/components/TopBreeds';
import { animalData } from '@/lib/getData';
import Image from 'next/image';
import Link from 'next/link';

const highPrice = animalData.length
  ? Math.max(...animalData.map((animal) => Number(animal.price) || 0))
  : 0;

export default function Home() {
  return (
    <>
      <section className='relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-[#0B3D2E] px-4 pb-14 pt-32 sm:px-8 lg:flex-row lg:gap-12 lg:px-14'>
        <div className='z-10 flex w-full max-w-2xl flex-col items-start gap-5'>
          <h1 className='text-4xl leading-tight text-white sm:text-5xl lg:text-7xl'>
            Your Qurbani animal,
            <br className='hidden lg:block' /> chosen with care,
            <br className='hidden lg:block' /> booked from home.
          </h1>
          <p className='max-w-xl text-base text-[#CFE0D6] sm:text-lg lg:text-xl'>
            Healthy cows and goats from farms across Bangladesh. Compare breeds, check details and book in minutes.
          </p>
          <div className='flex w-full flex-col gap-3 sm:w-auto sm:flex-row'>
            <Link
              className='rounded-md bg-[#C99A2E] px-7 py-3 text-center font-bold text-[#17231F] transition-colors hover:bg-[#ddb443]'
              href='/all-animals'
            >
              Browse animals
            </Link>
            <Link
              className='rounded-md border-2 border-white px-7 py-[10px] text-center font-bold text-white transition-colors hover:bg-white/10'
              href='/#bookingworks'
            >
              See how booking works
            </Link>
          </div>
        </div>

        <div className='relative z-10 w-full max-w-[600px]'>
          <Image
            alt='A healthy Qurbani animal from a local farm'
            className='h-auto w-full opacity-90'
            height={450}
            priority
            src='/hero-image.png'
            width={600}
          />
          {highPrice > 0 && (
            <div className='absolute bottom-[18%] left-1/2 w-[min(42%,200px)] -translate-x-1/2'>
              <Image alt='' className='h-auto w-full' height={100} src='/pricetag.png' width={200} />
              <span className='absolute top-10 -rotate-5 inset-0 flex items-center justify-center pb-2 text-sm font-bold text-white sm:text-base'>
                ৳{highPrice.toLocaleString('en-BD')}
              </span>
            </div>
          )}
        </div>

        <Image
          alt=''
          aria-hidden='true'
          className='pointer-events-none absolute left-1/2 top-1/2 z-0 h-auto w-[min(90vw,700px)] -translate-x-1/2 -translate-y-1/2 opacity-10'
          height={700}
          src='/moon-watermark.png'
          width={700}
        />
      </section>
      <Featured />
      <QurbaniTips />
      <TopBreeds />
      <BookingWorks />
    </>
  );
}
