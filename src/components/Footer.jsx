import Link from 'next/link';

const Footer = () => (
    <footer className='border-b border-white bg-[#0B3D2E] px-4 py-10 sm:px-8 sm:py-12 lg:px-15'>
        <div className='mx-auto flex max-w-[1440px] flex-col gap-8'>
            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
                <div className='flex flex-col gap-4'>
                    <div>
                        <h2 className='text-[22px] font-bold text-white'>QurbaniHat</h2>
                        <p className='text-sm font-bold text-[#D5DBCB]'>কুরবানীরহাট</p>
                    </div>
                    <p className='max-w-sm text-sm leading-6 text-[#D5DBCB]'>
                        A trusted online haat for healthy Qurbani cows and goats from farms across Bangladesh.
                    </p>
                </div>

                <div className='flex flex-col gap-2'>
                    <h3 className='font-bold text-[#C99A2E]'>Explore</h3>
                    <ul className='space-y-1 text-sm text-[#D5DBCB]'>
                        <li><Link className='underline' href='/'>Home</Link></li>
                        <li><Link className='underline' href='/animals'>All Animals</Link></li>
                        <li><Link className='underline' href='/login'>Login</Link></li>
                        <li><Link className='underline' href='/register'>Register</Link></li>
                    </ul>
                </div>

                <div className='flex flex-col gap-2'>
                    <h3 className='font-bold text-[#C99A2E]'>Contact</h3>
                    <address className='space-y-2 text-sm not-italic text-[#D5DBCB]'>
                        <p>Green Road, Dhanmondi, Dhaka-1205.</p>
                        <p><a href='tel:+8801823316387'>+880 1823 316387</a></p>
                        <p><a className='break-all underline' href='mailto:mdsani3121@gmail.com'>mdsani3121@gmail.com</a></p>
                    </address>
                </div>

                <div className='flex flex-col gap-3'>
                    <h3 className='font-bold text-[#C99A2E]'>Social media</h3>
                    <p className='max-w-xs text-sm leading-6 text-[#D5DBCB]'>
                        Official social links will be added when QurbaniHat accounts are available.
                    </p>
                </div>
            </div>

            <div className='border-t border-[#D5DBCB] pt-4 text-center text-sm text-[#D5DBCB]'>
                <p>29/11/2026 QurbaniHat. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer;
