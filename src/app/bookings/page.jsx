import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { headers } from 'next/headers';
import { auth } from '../lib/auth';
import { FaClock, FaRegCalendarAlt } from 'react-icons/fa';
import { IoLocationOutline, IoTicketOutline, IoSparkles } from 'react-icons/io5';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { HiOutlineEye } from 'react-icons/hi';
import BookingDeleteDialogue from '@/components/ui/BookingDeleteDialogue';

const formatDate = (value) =>
    value
        ? new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '—';

const getTripState = (departure) =>
    departure && new Date(departure) >= new Date()
        ? { label: 'Upcoming', chip: 'bg-emerald-400/20 text-emerald-700 ring-emerald-300/60', dot: 'bg-emerald-500' }
        : { label: 'Completed', chip: 'bg-gray-100 text-gray-600 ring-gray-300/60', dot: 'bg-gray-400' };

const BookingPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(), // you need to pass the headers object.
    });

    const { token } = await auth.api.getToken({
        headers: await headers()
    })

    console.log(token);

    const user = session?.user;

    const res = await fetch(`http://localhost:5000/bookings/${user?.id}`, { cache: 'no-store', headers: {
        authorization: `Bearer ${token}`
    } });
    const bookings = await res.json();

    return (
        <main className="relative min-h-[calc(100vh-200px)] overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-sky-50 px-4 py-16 [background-image:radial-gradient(#bfe9f2_1px,transparent_1px)] [background-size:22px_22px]">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-cyan-300/30 blur-3xl animate-pulse" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-sky-400/20 blur-3xl animate-pulse" />

            <div className="relative mx-auto max-w-5xl">
                {/* Header */}
                <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.35em] text-[#15A1BF]">
                            <IoSparkles /> Your trips
                        </p>
                        <h1 className="mt-2 bg-gradient-to-r from-gray-900 via-gray-800 to-[#15A1BF] bg-clip-text text-6xl font-black tracking-tight text-transparent">
                            My Bookings
                        </h1>
                        <p className="mt-3 text-gray-500">Manage and view your upcoming travel plans</p>
                    </div>

                    <div className="rounded-2xl border border-white/70 bg-white/70 px-6 py-4 text-center shadow-lg shadow-cyan-200/40 backdrop-blur-xl">
                        <p className="text-4xl font-black text-[#15A1BF]">{bookings.length}</p>
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Total trips</p>
                    </div>
                </header>

                {/* Empty state */}
                {bookings.length === 0 && (
                    <div className="flex flex-col items-center gap-4 rounded-[2rem] border-2 border-dashed border-cyan-200 bg-white/60 p-14 text-center backdrop-blur-xl">
                        <span className="flex h-20 w-20 animate-pulse items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-100 to-sky-100 text-4xl text-[#15A1BF] shadow-inner">
                            <IoTicketOutline />
                        </span>
                        <h2 className="text-2xl font-black text-gray-800">No bookings yet</h2>
                        <p className="text-gray-500">Explore destinations and book your next adventure.</p>
                        <Link
                            href="/destinations"
                            className="mt-2 rounded-full bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] px-7 py-3 font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70"
                        >
                            Browse Destinations
                        </Link>
                    </div>
                )}

                {/* Ticket list */}
                <div className="space-y-8">
                    {bookings.map((booking) => {
                        const trip = getTripState(booking.depurtureDate);
                        const meta = [
                            { icon: <FaRegCalendarAlt />, label: 'Departure', value: formatDate(booking.depurtureDate) },
                            { icon: <FaClock />, label: 'Duration', value: booking.duration || '—' },
                            { icon: <IoTicketOutline />, label: 'Booking ID', value: booking._id?.slice(-6).toUpperCase() },
                        ];

                        return (
                            <div
                                key={booking._id}
                                className="group rounded-[2rem] bg-gradient-to-br from-cyan-300 via-white to-sky-300 p-[1.5px] shadow-[0_30px_60px_-25px_rgba(21,161,191,0.45)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-25px_rgba(21,161,191,0.6)]"
                            >
                                <article className="relative grid overflow-hidden rounded-[2rem] bg-white md:grid-cols-[300px_1fr]">
                                    {/* Image panel */}
                                    <div className="relative h-60 overflow-hidden md:h-auto">
                                        {booking.imageUrl && (
                                            <Image
                                                src={booking.imageUrl}
                                                alt={booking.destinationName || 'Destination'}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 300px"
                                                className="object-cover transition duration-700 group-hover:scale-110"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                        <span className={`absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 backdrop-blur-md ${trip.chip}`}>
                                            <span className={`h-2 w-2 animate-pulse rounded-full ${trip.dot}`} />
                                            {trip.label}
                                        </span>

                                        {booking.category && (
                                            <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                                                {booking.category}
                                            </span>
                                        )}
                                    </div>

                                    {/* Ticket perforation */}
                                    <div className="pointer-events-none absolute inset-y-0 left-[300px] hidden border-l-2 border-dashed border-cyan-200 md:block" />
                                    <span className="absolute -top-3 left-[300px] hidden h-6 w-6 -translate-x-1/2 rounded-full bg-[#f3fcfe] ring-1 ring-cyan-100 md:block" />
                                    <span className="absolute -bottom-3 left-[300px] hidden h-6 w-6 -translate-x-1/2 rounded-full bg-[#f3fcfe] ring-1 ring-cyan-100 md:block" />

                                    {/* Details */}
                                    <div className="relative flex flex-col gap-6 p-7 md:p-9">
                                        {/* Watermark */}
                                        <span className="pointer-events-none absolute -right-4 -top-6 select-none text-[9rem] font-black leading-none text-gray-100">
                                            {booking.country?.charAt(0)}
                                        </span>

                                        <div className="relative">
                                            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-cyan-600">
                                                <IoLocationOutline /> {booking.country}
                                            </p>
                                            <h2 className="mt-2 text-4xl font-black leading-tight tracking-tight text-gray-900 md:text-5xl">
                                                {booking.destinationName}
                                            </h2>
                                        </div>

                                        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-3">
                                            {meta.map(({ icon, label, value }) => (
                                                <div
                                                    key={label}
                                                    className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-white to-cyan-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-cyan-100"
                                                >
                                                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                                        <span className="text-[#15A1BF]">{icon}</span> {label}
                                                    </p>
                                                    <p className="mt-2 font-black text-gray-800">{value}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="relative mt-auto flex flex-wrap items-end justify-between gap-5 border-t border-dashed border-cyan-200 pt-6">
                                            <div>
                                                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Total</p>
                                                <p className="bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] bg-clip-text text-5xl font-black text-transparent">
                                                    ${booking.price}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <BookingDeleteDialogue booking={booking} />
                                                <Link
                                                    href={`/destinations/${booking.destinationID}`}
                                                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:-translate-y-0.5 hover:shadow-cyan-400/70"
                                                >
                                                    <HiOutlineEye /> View
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
};

export default BookingPage;