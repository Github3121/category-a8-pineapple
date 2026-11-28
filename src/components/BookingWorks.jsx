import BookingWorksCard from './BookingWorksCard';

const bookingSteps = [
    { title: 'Choose an animal', description: 'Browse animals and compare their details.' },
    { title: 'Send a request', description: 'Share your contact details in the booking form.' },
    { title: 'Confirm your booking', description: 'Our team will call to confirm the next steps.' },
];

const BookingWorks = () => (
    <section id='bookingworks' className='border-b border-dashed border-gray-500 bg-[#0B3D2E] px-4 py-12 sm:px-8 sm:py-16 lg:px-15'>
        <div className='mx-auto flex max-w-[1440px] flex-col gap-8'>
            <h2 className='text-3xl font-bold text-white sm:text-4xl lg:text-[53px]'>How booking works</h2>
            <div className='grid gap-7 text-white md:grid-cols-3 md:gap-8'>
                {bookingSteps.map((step, index) => (
                    <BookingWorksCard key={step.title} listOfNum={index + 1} {...step} />
                ))}
            </div>
        </div>
    </section>
);

export default BookingWorks;
