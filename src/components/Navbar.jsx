
"use client"

import { authClient } from '@/app/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const navLinkClass =
    "group relative px-4 py-2 rounded-full font-semibold text-gray-600 transition hover:text-[#15A1BF] hover:bg-cyan-50";

const navLinkUnderline =
    "absolute left-1/2 -bottom-0.5 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] transition-all duration-300 group-hover:w-2/3";

const Navbar = () => {
    const {
        data: session,
    } = authClient.useSession()
    // console.log(session);

    const user = session?.user;

    const handleSignout = async () => {
        await authClient.signOut();     
    }

    return (
        <header className="sticky top-0 z-50 px-4 pt-4">
            <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-white/60 bg-white/70 px-5 py-3 shadow-[0_20px_50px_-20px_rgba(21,161,191,0.35)] backdrop-blur-xl">

                {/* Left links */}
                <ul className="flex items-center gap-1">
                    <li>
                        <Link href={'/'} className={navLinkClass}>
                            Home
                            <span className={navLinkUnderline} />
                        </Link>
                    </li>
                    <li>
                        <Link href={'/destinations'} className={navLinkClass}>
                            Destinations
                            <span className={navLinkUnderline} />
                        </Link>
                    </li>
                    <li>
                        <Link href={'/bookings'} className={navLinkClass}>
                            My Bookings
                            <span className={navLinkUnderline} />
                        </Link>
                    </li>
                    <li>
                        <Link href={'/add-destination'} className={navLinkClass}>
                            Add Destination
                            <span className={navLinkUnderline} />
                        </Link>
                    </li>
                </ul>

                {/* Center logo */}
                <div className="absolute left-1/2 -translate-x-1/2 transition duration-500 hover:scale-105">
                    <Image
                        src={'/assets/Wanderlast.png'}
                        alt='Wanderlast Logo'
                        width={170}
                        height={170}
                        className="h-auto w-auto drop-shadow-md"
                    />
                </div>

                {/* Right side */}
                <ul className="flex items-center gap-3">
                    <li>
                        <Link href={'/profile'} className={navLinkClass}>
                            Profile
                            <span className={navLinkUnderline} />
                        </Link>
                    </li>

                    {user
                        ? <>
                            <li>
                                <div className="rounded-full bg-gradient-to-br from-[#15A1BF] to-cyan-300 p-[2px] shadow-md transition hover:scale-110 hover:shadow-cyan-300/70">
                                    <Avatar>
                                        <Avatar.Image referrerPolicy="no-referrer" alt={user?.name} src={user?.image} />
                                        <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
                                    </Avatar>
                                </div>
                            </li>
                            <Button
                                onClick={handleSignout}
                                variant='danger'
                                className="rounded-full px-5 font-bold shadow-lg shadow-red-200/60 transition hover:-translate-y-0.5 hover:shadow-red-300/80"
                            >
                                Sign out
                            </Button>
                        </>
                        : <>
                            <li>
                                <Link
                                    href={'/login'}
                                    className="rounded-full border border-[#15A1BF]/40 px-5 py-2 font-bold text-[#15A1BF] transition hover:bg-[#15A1BF] hover:text-white"
                                >
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={'/signup'}
                                    className="rounded-full bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] px-5 py-2 font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70"
                                >
                                    Signup
                                </Link>
                            </li>
                        </>}
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;