import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaRegCalendarAlt, FaStar } from 'react-icons/fa';
import { GoArrowUpRight } from 'react-icons/go';
import { IoLocationOutline } from 'react-icons/io5';

const DestinationCard = ({ destination }) => {
    const { _id, destinationName, country, category, price, duration, imageUrl } = destination;

    return (
        <article
            className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5 shadow-[0_10px_40px_-12px_rgba(21,161,191,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(21,161,191,0.55)]"
        >
            {/* Image area */}
            <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={destinationName}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                {/* Category chip (glass) */}
                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                    {category}
                </span>

                {/* Rating badge */}
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-[#15A1BF] px-3 py-1 text-sm font-semibold text-white shadow-lg">
                    <FaStar className="text-yellow-300" /> 4.5
                </span>

                {/* Title over image */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="flex items-center gap-1 text-sm font-semibold uppercase tracking-widest text-cyan-200">
                        <IoLocationOutline /> {country}
                    </p>
                    <h4 className="mt-1 text-3xl font-extrabold leading-tight drop-shadow-lg">
                        {destinationName}
                    </h4>
                </div>
            </div>

            {/* Ticket body */}
            <div className="relative flex flex-1 flex-col p-5">
                {/* Ticket notches */}
                <span className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-white ring-1 ring-black/5" />
                <span className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-white ring-1 ring-black/5" />

                {/* Dashed divider */}
                <div className="mb-4 border-t-2 border-dashed border-cyan-200" />

                {/* Big faded watermark */}
                <span className="pointer-events-none absolute right-3 top-4 select-none text-[7rem] font-black leading-none text-gray-100">
                    {country?.charAt(0)}
                </span>

                <div className="relative flex items-end justify-between">
                    <div className="flex items-center gap-2 rounded-xl bg-cyan-50 px-3 py-2 text-sm font-semibold text-gray-700">
                        <FaRegCalendarAlt className="text-[#15A1BF]" />
                        {duration}
                    </div>

                    <p className="text-right">
                        <span className="text-3xl font-extrabold text-gray-900">${price}</span>
                        <span className="block text-xs uppercase tracking-wider text-gray-500">per person</span>
                    </p>
                </div>

                {/* Book button */}
                <Link
                    href={`/destinations/${_id}`}
                    className="group/btn relative mt-5 flex items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#15A1BF] to-[#0B6E85] px-5 py-3 font-bold text-white shadow-lg shadow-cyan-300/40 transition hover:shadow-cyan-400/60"
                >
                    <span>Book Now</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 group-hover/btn:rotate-12">
                        <GoArrowUpRight className="text-lg" />
                    </span>
                </Link>
            </div>
        </article>
    );
};

export default DestinationCard;