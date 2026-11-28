'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { RiMoonFill } from 'react-icons/ri';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const ProfilePage = () => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [feedback, setFeedback] = useState('');
    const [saveError, setSaveError] = useState(false);

    useEffect(() => {
        if (!isPending && !user) {
            router.replace('/login');
        }
    }, [isPending, router, user]);

    const handleUpdate = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = formData.get('name')?.toString().trim();
        const image = formData.get('image')?.toString().trim() || null;

        if (!name) {
            setSaveError(true);
            setFeedback('Please enter your name.');
            return;
        }

        setIsSaving(true);
        setFeedback('');

        try {
            const { error } = await authClient.updateUser({ name, image });

            if (error) {
                setSaveError(true);
                setFeedback(error.message || 'Your profile could not be updated.');
                return;
            }

            setSaveError(false);
            setFeedback('Your profile has been updated.');
            setIsEditing(false);
        } catch (error) {
            setSaveError(true);
            setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const initials = user?.name
        ?.split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return (
        <main className='min-h-screen bg-[#EEF1E8] text-[#17231F]'>
            <div className='relative flex h-[214px] items-center justify-end overflow-hidden bg-[#0B3D2E] px-8 sm:px-12 lg:px-[5.5%]'>
                <RiMoonFill aria-hidden='true' className='text-[#C99A2E]/25' size={144} />
            </div>

            <section className='mx-auto w-full max-w-[1368px] px-6 pb-16 sm:px-10 lg:px-0'>
                {isPending ? (
                    <>
                        <span className="loading loading-spinner loading-xl"></span><br />
                        <p className='py-12 text-[#5B685F]' role='status'>Loading your profile...</p>
                    </>
                ) : !user ? (
                    <div className='py-12'>
                        <h1 className='text-3xl font-bold'>Sign in to view your profile</h1>
                        <p className='mt-2 text-[#5B685F]'>Your account details will appear here after you log in.</p>
                        <Link className='mt-6 inline-flex rounded-md bg-[#0B3D2E] px-6 py-4 font-bold text-white transition-colors hover:bg-[#082F23]' href='/login'>
                            Go to login
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className='relative flex flex-col gap-6 pb-10 sm:flex-row sm:items-start sm:gap-10'>
                            <div className='-mt-[94px] flex h-[188px] w-[188px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[8px] border-white bg-[#BEC9AE] text-4xl font-bold text-[#0B3D2E]'>
                                {user.image ? (
                                    <Image
                                        alt={`${user.name}'s profile`}
                                        className='h-full w-full object-cover'
                                        height={188}
                                        unoptimized
                                        src={user.image}
                                        width={188}
                                    />
                                ) : (
                                    <span aria-hidden='true'>{initials || 'U'}</span>
                                )}
                            </div>

                            <div className='pt-1'>
                                <h1 className='text-3xl font-extrabold leading-tight sm:text-[40px]'>{user.name}</h1>
                                <p className='mt-1 text-lg text-[#5B685F]'>{user.email}</p>
                                <button
                                    className='mt-5 min-h-14 rounded-md bg-[#0B3D2E] px-10 font-bold text-white transition-colors hover:bg-[#082F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]'
                                    onClick={() => {
                                        setFeedback('');
                                        setIsEditing((editing) => !editing);
                                    }}
                                    type='button'
                                >
                                    {isEditing ? 'Cancel editing' : 'Update information'}
                                </button>
                            </div>
                        </div>

                        <div className='max-w-[854px]'>
                            <h2 className='mb-5 text-2xl font-extrabold sm:text-[28px]'>Account details</h2>
                            {feedback && !isEditing && (
                                <p className='mb-4 text-sm font-medium text-[#0B3D2E]' role='status'>{feedback}</p>
                            )}
                            <dl className='border-t border-[#D2D9CA]'>
                                <div className='grid min-h-[60px] grid-cols-[minmax(100px,1fr)_2.5fr] items-center gap-4 border-b border-[#D2D9CA] py-3'>
                                    <dt className='text-[#5B685F]'>Name</dt>
                                    <dd className='break-words font-bold'>{user.name}</dd>
                                </div>
                                <div className='grid min-h-[60px] grid-cols-[minmax(100px,1fr)_2.5fr] items-center gap-4 border-b border-[#D2D9CA] py-3'>
                                    <dt className='text-[#5B685F]'>Email</dt>
                                    <dd className='break-words font-bold'>{user.email}</dd>
                                </div>
                                <div className='grid min-h-[60px] grid-cols-[minmax(100px,1fr)_2.5fr] items-center gap-4 border-b border-[#D2D9CA] py-3'>
                                    <dt className='text-[#5B685F]'>Photo link</dt>
                                    <dd className='break-all font-bold'>
                                        {user.image ? (
                                            <a className='hover:underline' href={user.image} rel='noreferrer' target='_blank'>{user.image}</a>
                                        ) : (
                                            <span className='font-normal text-[#5B685F]'>No photo added</span>
                                        )}
                                    </dd>
                                </div>
                            </dl>

                            {isEditing && (
                                <form className='mt-6 space-y-4 rounded-lg border border-[#D2D9CA] bg-white p-5 sm:p-6' onSubmit={handleUpdate}>
                                    <div>
                                        <label className='mb-1 block text-sm font-semibold' htmlFor='profile-name'>Name</label>
                                        <input
                                            autoComplete='name'
                                            className='h-12 w-full rounded-md border border-[#D2D9CA] px-4 outline-none focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                            defaultValue={user.name}
                                            id='profile-name'
                                            name='name'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className='mb-1 block text-sm font-semibold' htmlFor='profile-image'>Photo URL</label>
                                        <input
                                            className='h-12 w-full rounded-md border border-[#D2D9CA] px-4 outline-none focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                            defaultValue={user.image || ''}
                                            id='profile-image'
                                            name='image'
                                            placeholder='https://example.com/photo.jpg'
                                            type='url'
                                        />
                                    </div>
                                    {feedback && (
                                        <p className={saveError ? 'text-sm font-medium text-red-700' : 'text-sm font-medium text-[#0B3D2E]'} role={saveError ? 'alert' : 'status'}>
                                            {feedback}
                                        </p>
                                    )}
                                    <button
                                        className='min-h-12 rounded-md bg-[#0B3D2E] px-6 font-bold text-white transition-colors hover:bg-[#082F23] disabled:cursor-not-allowed disabled:opacity-60'
                                        disabled={isSaving}
                                        type='submit'
                                    >
                                        {isSaving ? 'Saving...' : 'Save changes'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </>
                )}
            </section>
        </main>
    );
};

export default ProfilePage;
