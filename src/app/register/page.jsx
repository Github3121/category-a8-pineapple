'use client';

import { authClient, useSession } from '@/lib/auth-client';
import Link from 'next/link';
import { RiMoonFill } from 'react-icons/ri';

const RegisterPage = () => {
    const handlesignup = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const formObject = Object.fromEntries(formData.entries());
        const { data, error } = await authClient.signUp.email({
            name: formObject.name, // user display name
            email: formObject.email, // user email address
            image: formObject.photoUrl, // User image URL (optional)
            password: formObject.password, // user password -> min 8 characters by default
            callbackURL: "/login" // A URL to redirect to after the user verifies their email (optional)
        });
        if (data) {
            alert('Successfully Register');
        }
        if (error) {
            alert(error.message);
        }
    }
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

                    <form className='mt-4 space-y-2' onSubmit={(e) => handlesignup(e)}>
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
                                minLength={6}
                                name='password'
                                placeholder='At least 6 characters'
                                required
                                type='password'
                            />
                        </div>

                        <button className='h-[52px] w-full rounded-md bg-[#0B3D2E] text-sm font-bold text-white transition-colors hover:bg-[#082F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]' type='submit'>
                            Register
                        </button>
                    </form>

                    <div className='my-5 flex items-center gap-6 text-sm text-[#5B685F]' aria-hidden='true'>
                        <span className='h-px flex-1 bg-[#D2D9CA]' />
                        <span>or</span>
                        <span className='h-px flex-1 bg-[#D2D9CA]' />
                    </div>

                    <button className="btn bg-white text-black border-[#e5e5e5] w-full">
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
