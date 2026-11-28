const tips = [
    {
        title: 'Check age before you buy',
        description: 'Cattle should be at least two years old; goats and sheep at least one year.',
    },
    {
        title: 'Inspect the animal in person',
        description: 'Look for bright eyes, steady walking and a normal appetite.',
    },
    {
        title: 'Plan care until Eid',
        description: 'Provide clean water, fresh fodder and shade. Avoid moving animals in midday heat.',
    },
];

const QurbaniTips = () => (
    <section className='bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-15'>
        <div className='mx-auto flex max-w-[1440px] flex-col gap-8'>
            <div>
                <h2 className='text-3xl font-bold sm:text-4xl lg:text-[53px]'>Qurbani tips</h2>
                <p className='mt-2 text-base text-[#5B685F] sm:text-lg'>Simple checks that save trouble on Eid day.</p>
            </div>
            <div className='grid gap-7 md:grid-cols-3 md:gap-8'>
                {tips.map((tip) => (
                    <article className='flex flex-col gap-3' key={tip.title}>
                        <div aria-hidden='true' className='h-1.5 w-14 rounded-xl bg-[#C99A2E]' />
                        <h3 className='text-xl font-bold sm:text-2xl'>{tip.title}</h3>
                        <p className='text-sm leading-6 text-[#5B685F] sm:text-base'>{tip.description}</p>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default QurbaniTips;
