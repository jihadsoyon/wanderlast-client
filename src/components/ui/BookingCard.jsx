'use client';

import { authClient } from '@/app/lib/auth-client';
import { useState } from 'react';
import { FaCheck, FaMinus, FaPlus } from 'react-icons/fa';
import { GoArrowUpRight } from 'react-icons/go';

const BookingCard = ({ destination }) => {
    const { destinationName, price, imageUrl, duration, country, category } = destination
    const [guests, setGuests] = useState(1);
    const [date, setDate] = useState('');
    const [booked, setBooked] = useState(false);

    const total = Number(price) * guests;
    const editedDate = new Date(date);
    const {
        data: session,
    } = authClient.useSession()
    // console.log(session);

    const user = session?.user;
    console.log(user);

    const handleBook = async() => {
        if (!date) return;
        setBooked(true);

        const bookingData = {
           userID: user?.id,
           userName: user?.name,
           userImage: user?.image,
           userEmail: user?.email,
           depurtureDate: editedDate,
           destinationID: destination._id,
           destinationName,
           price,
           imageUrl,
           duration,
           country,
           category
        }
        
        const {data: tokendata} = await authClient.token()
        console.log(tokendata);

        const res = await fetch('http://localhost:5000/bookings', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                authorization : `Bearer ${tokendata?.token}`
            },
            body: JSON.stringify(bookingData)
        })

        const data = await res.json();
        console.log(data);



    };

    return (
        <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_30px_60px_-20px_rgba(21,161,191,0.35)]">
            {/* Decorative corner blob */}
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-[#15A1BF] to-cyan-300 opacity-20 blur-2xl" />

            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Starting from</p>
            <p className="text-5xl font-black text-[#15A1BF]">${price}</p>
            <p className="text-sm text-gray-500">per person</p>

            <div className="mt-6 space-y-4">
                <label className="block">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Departure</span>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 p-3 font-semibold outline-none transition focus:border-[#15A1BF] focus:ring-4 focus:ring-cyan-100"
                    />
                </label>

                <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Guests</span>
                    <div className="mt-2 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-2">
                        <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow transition hover:bg-[#15A1BF] hover:text-white active:scale-90"
                        >
                            <FaMinus />
                        </button>
                        <span className="text-xl font-black">{guests}</span>
                        <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow transition hover:bg-[#15A1BF] hover:text-white active:scale-90"
                        >
                            <FaPlus />
                        </button>
                    </div>
                </div>

                <div className="flex items-end justify-between rounded-2xl bg-cyan-50 p-4">
                    <span className="text-sm font-semibold text-gray-600">Total</span>
                    <span className="text-3xl font-black text-gray-900">${total}</span>
                </div>
            </div>

            <button
                type="button"
                onClick={handleBook}
                disabled={!date || booked}
                className="group mt-6 flex w-full items-center justify-between rounded-2xl bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] px-6 py-4 font-bold text-white shadow-lg shadow-cyan-300/50 transition hover:shadow-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span>{booked ? 'Booked!' : 'Book Now'}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-1 group-hover:-translate-y-1">
                    {booked ? <FaCheck /> : <GoArrowUpRight />}
                </span>
            </button>

            {booked && (
                <p className="mt-3 text-center text-sm font-semibold text-green-600">
                    {destinationName} booked for {guests} guest(s). Confetti not included 🎉
                </p>
            )}

            <ul className="mt-6 space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2"><FaCheck className="text-[#15A1BF]" /> Free cancellation up to 7 days</li>
                <li className="flex items-center gap-2"><FaCheck className="text-[#15A1BF]" /> Travel insurance included</li>
                <li className="flex items-center gap-2"><FaCheck className="text-[#15A1BF]" /> 24/7 customer support</li>
            </ul>
        </div>
    );
};

export default BookingCard; 