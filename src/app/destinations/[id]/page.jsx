import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaRegCalendarAlt, FaCheck, FaArrowLeft } from 'react-icons/fa';
import { IoLocationOutline } from 'react-icons/io5';
import BookingCard from '@/components/ui/BookingCard';
import { EditModal } from '@/components/ui/EditModal';
import { DeleteDialogue } from '@/components/ui/DeleteDialogue';
import { auth } from '@/app/lib/auth';
import { headers } from 'next/headers';

const defaultHighlights = [
    'Luxury beachfront accommodation',
    'Traditional local spa treatment',
    'Sunrise trek to the highest viewpoint',
    'Private dinner under the stars',
];

const DestinationDetailsPage = async ({ params }) => {
    const { id } = await params;
    const {token} =await auth.api.getToken({
        headers: await headers()
    })

    console.log(token);

    const res = await fetch(`http://localhost:5000/destinations/${id}`, {
        cache: 'no-store',
        headers: {
            authorization: `Bearer ${token}`
        }
    });

    if (!res.ok) {
        throw new Error(`Failed to load destination: ${res.status}`);
    }

    const destination = await res.json();
    const {
        destinationName,
        country,
        category,
        price,
        duration,
        imageUrl,
        description,
        highlights = defaultHighlights,
    } = destination;

    return (
        <main className="relative overflow-hidden bg-white">
            {/* Floating blobs for background energy */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl animate-pulse" />
            <div className="pointer-events-none absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl animate-pulse" />

            {/* Back link */}
            <div className="relative max-w-6xl mx-auto px-4 pt-8 flex justify-between">
<span>                <Link
                    href="/destinations"
                    className="inline-flex items-center gap-2 font-semibold text-gray-600 transition hover:gap-4 hover:text-[#15A1BF]"
                >
                    <FaArrowLeft /> Back to Destinations
                </Link></span>
                <div className='flex  items-center gap-2'>
                    <span><EditModal destination={destination}/></span>
                    <span><DeleteDialogue destination={destination} /></span>
                </div>
            </div>

            {/* HERO */}
            <section className="relative mx-auto mt-6 max-w-6xl px-4">
                <div className="group relative h-[420px] w-full overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(21,161,191,0.5)]">
                    <Image
                        src={imageUrl}
                        alt={destinationName}
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1152px"
                        className="object-cover transition duration-1000 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Category chip */}
                    <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white backdrop-blur-md">
                        {category}
                    </span>

                    {/* Floating price sticker */}
                    <div className="absolute right-6 top-6 -rotate-6 rounded-2xl bg-white px-5 py-3 shadow-2xl animate-bounce [animation-duration:3s]">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Starting from</p>
                        <p className="text-2xl font-extrabold text-[#15A1BF]">${price}</p>
                    </div>

                    {/* Title glass card */}
                    <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl md:right-auto md:max-w-xl">
                        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
                            <IoLocationOutline /> {country}
                        </p>
                        <h1 className="mt-2 text-5xl font-black leading-none tracking-tight md:text-6xl">
                            {destinationName}
                        </h1>
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-semibold">
                            <span className="flex items-center gap-1 rounded-full bg-yellow-400/90 px-3 py-1 text-gray-900">
                                <FaStar /> 4.9
                            </span>
                            <span className="flex items-center gap-2">
                                <FaRegCalendarAlt /> {duration}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTENT */}
            <section className="relative mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-12 px-4 pb-24 lg:grid-cols-3">
                {/* Left column */}
                <div className="space-y-14 lg:col-span-2">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight">Overview</h2>
                        <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>
                    </div>

                    <div>
                        <h2 className="text-3xl font-black tracking-tight">Highlights</h2>
                        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                            {highlights.map((item, index) => (
                                <li
                                    key={item}
                                    className="group flex items-center gap-4 rounded-2xl border border-cyan-100 bg-gradient-to-br from-white to-cyan-50 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-200/60"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15A1BF] text-white transition group-hover:rotate-12 group-hover:scale-110">
                                        <FaCheck />
                                    </span>
                                    <span className="font-semibold text-gray-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Duration timeline */}
                    <div>
                        <h2 className="text-3xl font-black tracking-tight">Trip Pulse</h2>
                        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
                            {Array.from({ length: 7 }).map((_, i) => (
                                <div key={i} className="flex min-w-[90px] flex-col items-center gap-2">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#15A1BF] bg-white font-black text-[#15A1BF] transition hover:scale-125 hover:bg-[#15A1BF] hover:text-white">
                                        {i + 1}
                                    </span>
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Day {i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right column: sticky booking */}
                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <BookingCard destination={destination} />
                </aside>
            </section>
        </main>
    );
};

export default DestinationDetailsPage;