import BookingWorks from "@/components/BookingWorks";
import Featured from "@/components/Featured";
import QurbaniTips from "@/components/QurbaniTips";
import TopBreeds from "@/components/TopBreeds";
import { animalData } from "@/lib/getData";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const highPrice = animalData.toSorted((a, b) => b.price - a.price)[0].price;
  console.log(highPrice)
  return (
    <>
      <div className="relative flex justify-center items-center bg-[#0B3D2E] h-screen gap-20">
        <div className="flex flex-col justify-between items-start gap-5 z-1">
          <h1 className="text-[85.3312px] text-white leading-25">Your Qurbani animal, <br />chosen with care, <br />booked from home.</h1>
          <p className="text-[#CFE0D6] text-[25.3327px]">Healthy cows and goats from farms across Bangladesh. <br />Compare breeds, check details and book in minutes.</p>
          <div className="flex justify-between items-center gap-4">
            <Link href={'/all-animals'}>
              <button className="text-[calc(16*1.3333)] rounded-md font-bold px-8 py-3 bg-[#C99A2E] cursor-pointer">
                Browse animals
              </button>
            </Link>
            <Link href={'#bookingworks'}>
              <button className="text-[calc(16*1.3333)] rounded-md font-bold px-8 py-3 text-white border-2 border-white cursor-pointer hover:">See how booking works</button>
            </Link>
          </div>
        </div>
        <div className="relative z-2">
          <Image className="opacity-80" src={'/hero-image.png'} width={600} height={0} alt='hero-image.png' />
          <span className="absolute bottom-40 left-1/2 -translate-x-1/2 after:content-['1,25,000/-'] after:text-xl after:font-bold after:text-white after:flex after:justify-center after:-rotate-5 after:absolute after:bottom-2/9 after:left-1/2 after:-translate-x-1/2">
            <Image src={'/pricetag.png'} width={200} height={100} alt='pricetag.png' />
          </span>
        </div>
        <Image className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" src={'/moon-watermark.png'} width={700} height={0} alt='moon-watermark.png' />
      </div>
      <Featured />
      <QurbaniTips />
      <TopBreeds />
      <BookingWorks />
    </>
  );
}
