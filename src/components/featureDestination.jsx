import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaStar, FaRegCalendarAlt } from 'react-icons/fa';
import { IoLocationOutline, IoArrowForward } from 'react-icons/io5';

const Skeleton = () => (
    <div className="grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-96 animate-pulse rounded-[2rem] bg-gradient-to-br from-cyan-100 to-sky-50" />
        ))}
    </div>
);

const DestinationTiles = async () => {
    const res = await fetch('http://localhost:5000/destinations', { cache: 'no-store' });
    const destinations = (await res.json()).slice(0, 3);

    return (
        <div className="grid gap-6 md:grid-cols-3">
            {destinations.map((d) => (
                <Link
                    key={d._id}
                    href={`/destinations/${d._id}`}
                    className="group relative h-96 overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(21,161,191,0.5)]"
                >
                    <Image
                        src={d.imageUrl}
                        alt={d.destinationName}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-[#15A1BF] px-3 py-1 text-sm font-bold text-white shadow-lg">
                        <FaStar className="text-yellow-300" /> 4.5
                    </span>

                    <div className="absolute inset-x-0 bottom-0 translate-y-4 p-6 text-white transition duration-500 group-hover:translate-y-0">
                        <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-[0.25em] text-cyan-200">
                            <IoLocationOutline /> {d.country}
                        </p>
                        <h3 className="mt-1 text-3xl font-black leading-tight">{d.destinationName}</h3>
                        <div className="mt-3 flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm font-semibold text-gray-200">
                                <FaRegCalendarAlt /> {d.duration}
                            </span>
                            <span className="text-2xl font-black">
                                ${d.price}
                                <span className="text-xs font-semibold text-gray-300">/person</span>
                            </span>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-md transition group-hover:bg-[#15A1BF]">
                            Book Now <IoArrowForward />
                        </span>
                    </div>
                </Link>
            ))}
        </div>
    );
};

const FeatureDestination = () => (
    <section className="relative mx-auto max-w-7xl px-4 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
                <p className="text-xs font-black uppercase tracking-[0.35em] text-[#15A1BF]">Handpicked</p>
                <h2 className="mt-2 text-5xl font-black tracking-tight text-gray-900">Featured Destinations</h2>
                <p className="mt-3 text-gray-500">Our most loved escapes, chosen by travelers like you.</p>
            </div>
            <Link
                href="/destinations"
                className="rounded-full border border-[#15A1BF]/40 px-6 py-3 font-bold text-[#15A1BF] transition hover:bg-[#15A1BF] hover:text-white"
            >
                All Destinations
            </Link>
        </div>

        <Suspense fallback={<Skeleton />}>
            <DestinationTiles />
        </Suspense>
    </section>
);

export default FeatureDestination;