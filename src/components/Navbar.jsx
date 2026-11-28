'use client';

import { authClient } from '@/lib/auth-client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const Navbar = () => {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();
    const user = session?.user;
    const [logoutError, setLogoutError] = useState('');
    const initials = user?.name
        ?.split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    const handleLogout = async () => {
        setLogoutError('');

        try {
            const { error } = await authClient.signOut();
            if (error) {
                setLogoutError(error.message);
            }
        } catch (error) {
            setLogoutError(error instanceof Error ? error.message : 'Unable to log out. Please try again.');
        }
    };

    const navLinkClass = (href) => (
        `border-b-2 pb-1 font-bold ${
            pathname === href
                ? 'border-[#C99A2E] text-[#0B3D2E]'
                : 'border-transparent text-[#5B685F] hover:text-[#0B3D2E]'
        }`
    );

    return (
        <header className='absolute top-0 z-50 w-full bg-[#ffffffb5] backdrop-blur-2xl'>
            <div className='mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-8 lg:px-10'>
                <Link aria-label='QurbaniHat home' className='flex shrink-0 items-center gap-2' href='/'>
                    <Image alt='' height={48} src='/logo.png' width={45} />
                    <span>
                        <span className='block text-xl font-bold text-[#0b3d2e]'>QurbaniHat</span>
                        <span className='block text-xs font-bold text-[#5B685F]'>কুরবানীরহাট</span>
                    </span>
                </Link>

                <nav aria-label='Main navigation' className='order-3 w-full sm:order-none sm:w-auto'>
                    <ul className='flex items-center justify-center gap-5 text-sm sm:gap-6 sm:text-base'>
                        <li><Link className={navLinkClass('/')} href='/'>Home</Link></li>
                        <li><Link className={navLinkClass('/all-animals')} href='/all-animals'>All Animals</Link></li>
                    </ul>
                </nav>

                <div className='ml-auto flex items-center gap-2 sm:gap-4'>
                    {user ? (
                        <>
                            <div className='dropdown dropdown-end'>
                                <button
                                    aria-label='Open profile menu'
                                    className='btn btn-ghost btn-circle h-10 min-h-10 w-10 overflow-hidden rounded-full border-2 border-transparent p-0 hover:border-[#C99A2E]'
                                    type='button'
                                >
                                    {user.image ? (
                                        <Image
                                            alt=''
                                            className='h-full w-full object-cover'
                                            height={40}
                                            src={user.image}
                                            unoptimized
                                            width={40}
                                        />
                                    ) : (
                                        <span aria-hidden='true' className='flex h-full w-full items-center justify-center rounded-full bg-[#BEC9AE] text-sm font-bold text-[#0B3D2E]'>
                                            {initials || 'U'}
                                        </span>
                                    )}
                                </button>
                                <ul className='menu dropdown-content z-50 mt-3 w-48 rounded-box border border-white bg-[#ffffffed] p-3 text-center shadow-lg'>
                                    <li className='pointer-events-none break-all px-2 py-1 text-sm'>{user.name}</li>
                                    <li><Link href='/profile'>Profile</Link></li>
                                </ul>
                            </div>
                            <button
                                className='rounded-md bg-red-600 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-red-700 sm:px-4'
                                onClick={handleLogout}
                                type='button'
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className='rounded-md border border-[#0B3D2E] px-3 py-2 text-sm font-bold text-[#0B3D2E] sm:px-4' href='/login'>
                                Login
                            </Link>
                            <Link className='rounded-md bg-[#0B3D2E] px-3 py-2 text-sm font-bold text-white sm:px-4' href='/register'>
                                Register
                            </Link>
                        </>
                    )}
                </div>

                {logoutError && (
                    <p className='order-4 w-full text-right text-xs font-medium text-red-700' role='alert'>
                        {logoutError}
                    </p>
                )}
            </div>
        </header>
    );
};

export default Navbar;
