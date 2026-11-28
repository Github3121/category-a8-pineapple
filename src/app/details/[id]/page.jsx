'use client';

import { animalData } from '@/lib/getData';
import Image from 'next/image';
import Link from 'next/link';
import { redirect, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const formatPrice = (price) => new Intl.NumberFormat('en-BD').format(price);

const DetailsPage = () => {
    const { id } = useParams();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    const animal = animalData.find((item) => String(item.id) === String(id));
    const animalGallery = animal?.gallery?.filter(Boolean);
    const gallery = animalGallery?.length ? animalGallery : animal?.image ? [animal.image] : [];
    const [activeImage, setActiveImage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const image = gallery.includes(activeImage) ? activeImage : gallery[0];

    useEffect(() => {
        if (!isPending && !user) {
            redirect('/login');
        }
    }, [isPending, user]);

    if (!animal) {
        return (
            <main className='min-h-screen bg-[#EEF1E8] px-4 pb-16 pt-28 sm:px-8 lg:px-12'>
                <div className='mx-auto max-w-6xl'>
                    <h1 className='text-3xl font-bold text-[#17231F]'>Animal not found</h1>
                    <p className='mt-2 text-[#5B685F]'>This animal may have been removed or the link is incorrect.</p>
                    <Link className='mt-6 inline-flex rounded-md bg-[#0B3D2E] px-5 py-3 font-bold text-white hover:bg-[#082F23]' href='/all-animals'>
                        Browse all animals
                    </Link>
                </div>
            </main>
        );
    }

    const details = [
        ['Type', animal.type],
        ['Breed', animal.breed],
        ['Weight', `${animal.weight} kg`],
        ['Age', `${animal.age} ${Number(animal.age) === 1 ? 'year' : 'years'}`],
        ['Location', animal.location],
        ['Category', animal.category],
    ];

    const handleBooking = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    animalId: animal.id,
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    address: formData.get('address'),
                }),
            });
            const result = await response.json();

            if (!response.ok) {
                toast.error(result.error || 'Unable to save your booking right now.');
                return;
            }

            const name = formData.get('name')?.toString().trim();
            toast.success(`Thanks${name ? `, ${name}` : ''}! Booking received for ${animal.name}. We will call you soon to confirm.`);
            form.reset();
            form.querySelectorAll('input').forEach((input) => {
                input.value = '';
            });
        } catch (error) {
            console.error('Failed to submit animal booking.', error);
            toast.error('Unable to reach the booking service. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className='min-h-screen bg-[#EEF1E8] px-4 pb-16 pt-24 text-[#17231F] sm:px-8 sm:pt-28 lg:px-12'>
            <div className='mx-auto max-w-[1368px]'>
                <nav aria-label='Breadcrumb' className='mb-5 text-sm text-[#5B685F]'>
                    <Link className='hover:underline' href='/'>Home</Link>
                    <span aria-hidden='true'> / </span>
                    <Link className='hover:underline' href='/all-animals'>All animals</Link>
                    <span aria-hidden='true'> / </span>
                    <span aria-current='page'>{animal.name}</span>
                </nav>

                <section className='grid gap-8 lg:grid-cols-2 lg:gap-10'>
                    <div>
                        <div className='relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-[#BEC9AE]'>
                            {image ? (
                                <Image
                                    alt={animal.name}
                                    className='h-full w-full object-cover'
                                    height={750}
                                    src={image}
                                    unoptimized
                                    width={1000}
                                />
                            ) : (
                                <span className='text-sm text-[#5B685F]'>No photo available</span>
                            )}
                            <span className='absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B3D2E]'>
                                {animal.category}
                            </span>
                        </div>

                        {gallery.length > 1 && (
                            <div className='mt-3 grid grid-cols-3 gap-3'>
                                {gallery.map((photo, index) => (
                                    <button
                                        aria-label={`View photo ${index + 1}`}
                                        aria-pressed={image === photo}
                                        className={`aspect-[4/2] overflow-hidden rounded-md bg-[#BEC9AE] ring-offset-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D2E] ${image === photo ? 'ring-2 ring-[#0B3D2E]' : ''}`}
                                        key={`${photo}-${index}`}
                                        onClick={() => setActiveImage(photo)}
                                        type='button'
                                    >
                                        <Image
                                            alt=''
                                            className='h-full w-full object-cover'
                                            height={200}
                                            src={photo}
                                            unoptimized
                                            width={400}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className='pt-1'>
                        <h1 className='text-3xl font-extrabold leading-tight sm:text-4xl'>{animal.name}</h1>
                        <p className='mt-1 text-[#5B685F]'>{animal.breed}, {animal.location}</p>

                        <div className='relative mt-5 inline-flex -rotate-2 items-center gap-3 bg-[#C92532] px-5 py-2.5 text-lg font-extrabold text-white shadow-sm'>
                            <span aria-hidden='true' className='h-2 w-2 rounded-full bg-white' />
                            <span>৳{formatPrice(animal.price)}</span>
                        </div>

                        <dl className='mt-8'>
                            {details.map(([label, value]) => (
                                <div className='grid grid-cols-[100px_1fr] gap-3 border-t border-[#D2D9CA] py-2 text-sm sm:grid-cols-[110px_1fr]' key={label}>
                                    <dt className='text-[#5B685F]'>{label}</dt>
                                    <dd className='font-semibold'>{value || 'Not specified'}</dd>
                                </div>
                            ))}
                        </dl>

                        <p className='mt-5 max-w-2xl text-sm leading-6 text-[#17231F]'>
                            {animal.description || `${animal.name} is available for Qurbani. Contact us for more information.`}
                        </p>
                    </div>
                </section>

                <section className='mt-10 grid gap-6 rounded-lg border border-[#D2D9CA] bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[minmax(210px,0.8fr)_2fr] lg:gap-10'>
                    <div>
                        <h2 className='text-2xl font-extrabold sm:text-[28px]'>Book this animal</h2>
                        <p className='mt-2 text-sm leading-5 text-[#5B685F]'>
                            Fill in your details and we will call you to confirm the booking.
                        </p>
                        {!isPending && !session?.user && (
                            <p className='mt-4 text-sm font-semibold text-[#0B3D2E]'>
                                Login is required to book.{' '}
                                <Link className='underline' href='/login'>Log in</Link>
                            </p>
                        )}
                    </div>

                    <form onSubmit={handleBooking} className='grid gap-x-4 gap-y-3 sm:grid-cols-2'>
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='booking-name'>Name</label>
                            <input
                                autoComplete='name'
                                className='h-11 w-full rounded-md border border-[#D2D9CA] bg-white px-3 text-sm outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                defaultValue={session?.user?.name || ''}
                                id='booking-name'
                                name='name'
                                placeholder='Your full name'
                                required
                            />
                        </div>
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='booking-email'>Email</label>
                            <input
                                autoComplete='email'
                                className='h-11 w-full rounded-md border border-[#D2D9CA] bg-white px-3 text-sm outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                defaultValue={session?.user?.email || ''}
                                id='booking-email'
                                name='email'
                                placeholder='you@example.com'
                                required
                                type='email'
                            />
                        </div>
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='booking-phone'>Phone</label>
                            <input
                                autoComplete='tel'
                                className='h-11 w-full rounded-md border border-[#D2D9CA] bg-white px-3 text-sm outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='booking-phone'
                                name='phone'
                                placeholder='01XXXXXXXXX'
                                required
                                type='tel'
                            />
                        </div>
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='booking-address'>Address</label>
                            <input
                                autoComplete='street-address'
                                className='h-11 w-full rounded-md border border-[#D2D9CA] bg-white px-3 text-sm outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='booking-address'
                                name='address'
                                placeholder='Village, upazila, district'
                                required
                            />
                        </div>
                        <div className='sm:col-span-2'>
                            <button className='inline-flex min-h-11 items-center justify-center rounded-md bg-[#0B3D2E] px-8 text-sm font-bold text-white transition-colors hover:bg-[#082F23] disabled:cursor-not-allowed disabled:opacity-60' disabled={isSubmitting || isPending || !session?.user} type='submit'>
                                {isPending ? 'Checking account...' : isSubmitting ? 'Submitting...' : 'Confirm Booking'}
                            </button>
                        </div>
                    </form>
                </section>
                <ToastContainer />
            </div>
        </main>
    );
};

export default DetailsPage;
