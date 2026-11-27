'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { usePathname } from 'next/navigation';

const Footer = () => {
    // const pathname = usePathname();
    // if ((pathname === '/login') || (pathname === '/register')) return null;

    return (
        <div className='flex flex-col justify-between gap-y-10 bg-[#0B3D2E] p-15 border-b border-white'>
            <div className='flex justify-between items-center'>
                <div className='flex flex-col justify-start items-start gap-6'>
                    <div>
                        <h2 className='text-[22px] text-white font-bold scale-y-110'>QurbaniHat</h2>
                        <p className='text-[14px] text-[#D5DBCB] font-bold'>কুরবানীরহাট</p>
                    </div>
                    <div>
                        <p className='text-[#D5DBCB]'>A trusted online haat for healthy Qurbani cows<br />and goats, raised on farms across Bangladesh</p>
                    </div>
                </div>
                <div className='flex flex-col gap-2'>
                    <h4 className='text-[#C99A2E] font-bold text-[16px]'>Explore</h4>
                    <ul className='text-[#D5DBCB] space-y-1'>
                        <li><Link className='underline' href={'/'}>Home</Link></li>
                        <li><Link className='underline' href={'/all-animals'}>All Animals</Link></li>
                        <li><Link className='underline' href={'/login'}>Login</Link></li>
                        <li><Link className='underline' href={'/register'}>Register</Link></li>
                    </ul>
                </div>
                <div className='flex flex-col gap-2'>
                    <h4 className='text-[#C99A2E] font-bold text-[16px]'>Contact</h4>
                    <ul className='text-[#D5DBCB] space-y-1'>
                        <li><address>Green Road, Dhanmondi, Dhaka-1205.</address></li>
                        <li><a href="tel:+8801823316387">+880 1823 316387</a></li>
                        <li>mdsani3121@gmail.com</li>
                    </ul>
                </div>
                <div className='flex flex-col gap-2'>
                    <h4 className='text-[#C99A2E] font-bold text-[16px]'>Follow us</h4>
                    <ul className='flex justify-around items-center gap-3 text-[#D5DBCB] text-[28px]'>
                        <li>
                            <Link href={''}>
                                <FaFacebook className='hover:text-gray-200 hover:scale-105 cursor-pointer' />
                            </Link>
                        </li>
                        <li>
                            <Link href={''}>
                                <FaInstagram className='cursor-pointer hover:text-gray-200 hover:scale-105' />
                            </Link>
                        </li>
                        <li>
                            <Link href={''}>
                                <FaYoutube className='cursor-pointer hover:text-gray-200 hover:scale-105' />
                            </Link>
                        </li>
                        <li>
                            <Link href={''}>
                                <FaXTwitter className='cursor-pointer hover:text-gray-200 hover:scale-105' />
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='text-center border-t border-[#D5DBCB] text-[#D5DBCB] pt-4'>
                <p>2027 QurbaniHat. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;