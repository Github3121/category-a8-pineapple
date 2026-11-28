const BookingWorksCard = ({ listOfNum, title, description }) => (
    <article className='flex items-start gap-4'>
        <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#C99A2E] font-extrabold text-[#C99A2E]'>
            {listOfNum}
        </span>
        <div className='flex flex-col gap-2'>
            <h3 className='text-xl font-bold sm:text-2xl'>{title}</h3>
            <p className='text-sm text-[#D5DBCB] sm:text-base'>{description}</p>
        </div>
    </article>
);

export default BookingWorksCard;
