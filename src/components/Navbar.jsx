import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <nav className='flex justify-between items-center shadow p-4 px-5'>
            <ul className='flex justify-between items-center gap-3 font-semibold'>
                <li>
                    <Link href={'/'}>Home</Link>
                </li>
                <li>
                    <Link href={'/destinations'}>Destinations</Link>
                </li>
                <li>
                    <Link href={'/booking'}>My Bookings</Link>
                </li>
                <li>
                    <Link href={'/add-destination'}>Add Destination</Link>
                </li>
            </ul>

            <div>
                <Image src={'/assets/Wanderlast.png'} alt='Wanderlast Logo' width={200} height={200} />
            </div>
            <ul className='flex justify-between items-center gap-3 font-semibold'>
                <li>
                    <Link href={'/profile'}>Profile</Link>
                </li>
                <li>
                    <Link href={'/login'}>Login</Link>
                </li>
                <li>
                    <Link href={'/signup'}>Signup</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;