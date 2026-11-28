'use client';

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { RiMoonFill } from 'react-icons/ri';
import { useState } from 'react';

const RegisterPage = () => {
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSignup = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        try {
            const { data, error: signupError } = await authClient.signUp.email({
                name: formData.get('name').toString().trim(),
                email: formData.get('email').toString().trim(),
                image: formData.get('photoUrl').toString().trim() || undefined,
                password: formData.get('password').toString(),
                callbackURL: '/login',
            });

            if (signupError) {
                setError(signupError.message);
            } else if (data) {
                setSuccess('Your account has been created. You can now log in.');
                form.reset();
            }
        } catch (signupError) {
            setError(signupError instanceof Error ? signupError.message : 'Unable to create your account.');
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleGoogleSignup = async () => {
        setError('');
        setIsSubmitting(true);

        try {
            const { error: signupError } = await authClient.signIn.social({
                provider: 'google',
                callbackURL: '/',
            });

            if (signupError) {
                setError(signupError.message);
            }
        } catch (signupError) {
            setError(signupError instanceof Error ? signupError.message : 'Unable to sign up with Google.');
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <div className='grid min-h-screen md:grid-cols-2'>
            <section className='flex min-h-[360px] flex-col items-center justify-center bg-[#0B3D2E] px-6 py-12 text-white md:min-h-screen'>
                <div className='flex h-[350px] w-[min(350px,80vw)] items-center justify-center rounded-t-full border-2 border-b-0 border-[#C99A2E] pb-10'>
                    <RiMoonFill aria-hidden='true' className='text-[#C99A2E]' size={112} />
                </div>
                <div className='mt-4 text-center'>
                    <h1 className='text-5xl font-bold leading-tight'>কুরবানীহাট</h1>
                    <p className='mt-2 text-base text-[#D5DBCB] md:text-lg'>Book your Qurbani animal in minutes.</p>
                </div>
            </section>

            <section className='flex items-center justify-center bg-[#EEF1E8] px-6 py-12 md:px-12'>
                <div className='w-full max-w-[520px]'>
                    <h2 className='text-3xl font-bold text-[#17231F] md:text-[38px]'>Create your account</h2>
                    <p className='mt-1 text-[#5B685F]'>Register to book Qurbani animals.</p>

                    {error && (
                        <div className='mt-5 rounded-md border border-[#F2A5A5] bg-[#FCE9E9] px-4 py-3 text-sm font-semibold text-[#A91D1D]' role='alert'>
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className='mt-5 rounded-md border border-[#a5f2a8] bg-[#ebfce9] px-4 py-3 text-sm font-semibold text-[#1d7a24]' role='status'>
                            {success}
                        </div>
                    )}

                    <form className='mt-4 space-y-2' onSubmit={handleSignup}>
                        <div>
                            <label className='mb-1 block text-sm font-semibold text-[#17231F]' htmlFor='name'>Name</label>
                            <input
                                autoComplete='name'
                                className='h-[52px] w-full rounded-md border border-[#D2D9CA] bg-white px-4 text-sm text-[#17231F] outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='name'
                                name='name'
                                placeholder='Your full name'
                                required
                                type='text'
                            />
                        </div>

                        <div>
                            <label className='mb-1 block text-sm font-semibold text-[#17231F]' htmlFor='email'>Email</label>
                            <input
                                autoComplete='email'
                                className='h-[52px] w-full rounded-md border border-[#D2D9CA] bg-white px-4 text-sm text-[#17231F] outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='email'
                                name='email'
                                placeholder='you@example.com'
                                required
                                type='email'
                            />
                        </div>

                        <div>
                            <label className='mb-1 block text-sm font-semibold text-[#17231F]' htmlFor='photoUrl'>Photo URL</label>
                            <input
                                autoComplete='url'
                                className='h-[52px] w-full rounded-md border border-[#D2D9CA] bg-white px-4 text-sm text-[#17231F] outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='photoUrl'
                                name='photoUrl'
                                placeholder='https://example.com/photo.jpg'
                                type='url'
                            />
                        </div>

                        <div>
                            <label className='mb-1 block text-sm font-semibold text-[#17231F]' htmlFor='password'>Password</label>
                            <input
                                autoComplete='new-password'
                                className='h-[52px] w-full rounded-md border border-[#D2D9CA] bg-white px-4 text-sm text-[#17231F] outline-none placeholder:text-[#89938B] focus:border-[#0B3D2E] focus:ring-2 focus:ring-[#0B3D2E]/15'
                                id='password'
                                minLength={8}
                                name='password'
                                placeholder='At least 8 characters'
                                required
                                type='password'
                            />
                        </div>

                        <button className='h-[52px] w-full rounded-md bg-[#0B3D2E] text-sm font-bold text-white transition-colors hover:bg-[#082F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E] disabled:cursor-not-allowed disabled:opacity-60' disabled={isSubmitting} type='submit'>
                            {isSubmitting ? 'Creating account...' : 'Register'}
                        </button>
                    </form>

                    <div className='my-5 flex items-center gap-6 text-sm text-[#5B685F]' aria-hidden='true'>
                        <span className='h-px flex-1 bg-[#D2D9CA]' />
                        <span>or</span>
                        <span className='h-px flex-1 bg-[#D2D9CA]' />
                    </div>

                    <button className="btn w-full border-[#e5e5e5] bg-white text-black disabled:opacity-60" disabled={isSubmitting} onClick={handleGoogleSignup} type='button'>
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>

                    <p className='mt-7 text-sm text-[#5B685F]'>
                        Already have an account?{' '}
                        <Link className='font-bold text-[#0B3D2E] hover:underline' href='/login'>Login</Link>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default RegisterPage;
