'use client';
import { authClient } from '@/lib/auth-client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navbar = () => {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();
    const user = session?.user;

    return (
        <div className='absolute flex justify-between items-center py-4 px-10 bg-[#ffffffb5] backdrop-blur-2xl w-full z-50'>
            <div className='flex justify-between items-center gap-2'>
                <Image src={'/logo.png'} width={45} height={100} alt='logo.png' />
                <div>
                    <h2 className='text-[24px] text-[#0b3d2e] font-bold scale-y-110'>QurbaniHat</h2>
                    <p className='text-[calc(12*1.3333)] text-[#5B685F] font-bold'>কুরবানীরহাট</p>
                </div>
            </div>
            <ul className='flex justify-between items-center gap-6 list-none text-[calc(16*1.3333)]'>
                <li className={`font-bold ${pathname === '/' ? 'border-b-2 border-[#C99A2E] text-[#0B3D2E] shadow-2xl shadow-[#C99A2E]' : 'text-[#5B685F] border-b-2 border-transparent'}`}><Link href={'/'}>Home</Link></li>
                <li className={`font-bold ${pathname === '/all-animals' ? 'border-b-2 border-[#C99A2E] text-[#0B3D2E]' : 'text-[#5B685F] border-b-2 border-transparent'}`}><Link href={'/all-animals'}>All Animals</Link></li>
            </ul>
            <div className='flex justify-between items-center gap-4'>
                {user ?
                    (
                        <>
                            <div className="dropdown rounded-full border-2 border-transparent hover:border-[#C99A2E] hover:shadow-background hover:shadow-amber-200">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle rounded-full w-10 avatar avatar-online avatar-placeholder">
                                    <img
                                        className='w-10 h-10 rounded-full object-cover block max-w-full '
                                        alt="Profile Picture"
                                        src={user.image} />
                                </div>
                                <div
                                    tabIndex={-1}
                                    className="menu menu-sm dropdown-content bg-[#ffffffb0] text-center border-2 border-white rounded-box z-1 mt-3 p-4 w-[180] shadow font-bold">
                                    {user.name}
                                    <li><Link className='btn' href={'/profile'}>Profile</Link></li>
                                </div>
                            </div>
                            <button onClick={() => authClient.signOut()} className='btn border-2 border-[#ffffff00] rounded-xl text-[calc(16*1.3333)] font-bold px-4 py-2 text-[#ffffff] bg-red-500 hover:bg-red-700'>
                                Logout
                            </button>
                        </>
                    ) :
                    (
                        <>
                            <Link href={'/login'} className='border-2 border-[#0B3D2E] rounded-xl text-[calc(16*1.3333)] font-bold px-4 py-2 text-[#0B3D2E]'>
                                Login
                            </Link>
                            <Link href={'/register'} className='rounded-xl bg-[#0B3D2E] text-white font-bold px-4 py-2.5 text-[calc(16*1.3333)]'>
                                Register
                            </Link>
                        </>
                    )}
            </div>
        </div>
    );
};

export default Navbar;