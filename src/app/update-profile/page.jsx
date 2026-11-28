'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export default function UpdateProfilePage() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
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
        } catch (error) {
            setSaveError(true);
            setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <main className='min-h-screen bg-[#EEF1E8] px-4 pb-16 pt-28 text-[#17231F] sm:px-8 lg:px-12'>
            <section className='mx-auto w-full max-w-2xl'>
                <Link className='font-semibold text-[#0B3D2E] underline' href='/my-profile'>
                    Back to profile
                </Link>
                <h1 className='mt-5 text-3xl font-extrabold sm:text-4xl'>Update information</h1>
                <p className='mt-2 text-[#5B685F]'>Update the name and photo shown on your QurbaniHat profile.</p>

                {isPending ? (
                    <p className='py-10 text-[#5B685F]' role='status'>Loading your account...</p>
                ) : user ? (
                    <form
                        className='mt-8 space-y-5 rounded-lg border border-[#D2D9CA] bg-white p-5 shadow-sm sm:p-7'
                        onSubmit={handleUpdate}
                    >
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='update-profile-name'>Name</label>
                            <input
                                autoComplete='name'
                                className='h-12 w-full rounded-md border border-[#D2D9CA] px-4 outline-none focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                defaultValue={user.name}
                                id='update-profile-name'
                                maxLength={120}
                                name='name'
                                required
                            />
                        </div>
                        <div>
                            <label className='mb-1 block text-sm font-semibold' htmlFor='update-profile-image'>Photo URL</label>
                            <input
                                className='h-12 w-full rounded-md border border-[#D2D9CA] px-4 outline-none focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                defaultValue={user.image || ''}
                                id='update-profile-image'
                                name='image'
                                placeholder='https://example.com/photo.jpg'
                                type='url'
                            />
                        </div>
                        {feedback && (
                            <p
                                className={saveError ? 'text-sm font-medium text-red-700' : 'text-sm font-medium text-[#0B3D2E]'}
                                role={saveError ? 'alert' : 'status'}
                            >
                                {feedback}
                            </p>
                        )}
                        <div className='flex flex-wrap items-center gap-4'>
                            <button
                                className='min-h-12 rounded-md bg-[#0B3D2E] px-6 font-bold text-white transition-colors hover:bg-[#082F23] disabled:cursor-not-allowed disabled:opacity-60'
                                disabled={isSaving}
                                type='submit'
                            >
                                {isSaving ? 'Saving...' : 'Save changes'}
                            </button>
                            {feedback && !saveError && (
                                <Link className='font-semibold text-[#0B3D2E] underline' href='/my-profile'>
                                    View profile
                                </Link>
                            )}
                        </div>
                    </form>
                ) : null}
            </section>
        </main>
    );
}
