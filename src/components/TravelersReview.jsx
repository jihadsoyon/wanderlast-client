import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const reviews = [
    {
        name: 'Sarah Mitchell',
        role: 'Solo traveler',
        text: 'Wanderlust planned every detail of my trip to Bali. The experience felt personal from start to finish.',
        initials: 'SM',
        gradient: 'from-cyan-400 to-sky-500',
    },
    {
        name: 'Rahim Ahmed',
        role: 'Adventure seeker',
        text: 'The Ladakh route was unreal. Booking was smooth and the guides knew every hidden viewpoint.',
        initials: 'RA',
        gradient: 'from-teal-400 to-emerald-500',
    },
    {
        name: 'Emily Chen',
        role: 'Honeymoon trip',
        text: 'Our Norway trip felt like a dream. Support answered at midnight when we needed it most.',
        initials: 'EC',
        gradient: 'from-sky-400 to-indigo-500',
    },
];

const TravelersReview = () => (
    <section className="relative mx-auto max-w-7xl px-4 py-24">
        <div className="mb-14 text-center">
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#15A1BF]">Testimonials</p>
            <h2 className="mt-2 text-5xl font-black tracking-tight text-gray-900">What Travelers Say</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
            {reviews.map(({ name, role, text, initials, gradient }) => (
                <figure
                    key={name}
                    className="group relative flex flex-col rounded-[2rem] border border-cyan-100 bg-white p-8 shadow-lg shadow-cyan-100/50 transition duration-500 hover:-translate-y-2 hover:border-[#15A1BF]/40 hover:shadow-2xl hover:shadow-cyan-200"
                >
                    <FaQuoteLeft className="absolute right-8 top-8 text-5xl text-cyan-100 transition group-hover:text-cyan-200" />

                    <div className="mb-5 flex gap-1 text-yellow-400">
                        {Array.from({ length: 5 }).map((_, i) => <FaStar key={i} />)}
                    </div>

                    <blockquote className="relative flex-1 text-lg leading-relaxed text-gray-600">
                        &ldquo;{text}&rdquo;
                    </blockquote>

                    <figcaption className="mt-8 flex items-center gap-4 border-t border-dashed border-cyan-200 pt-6">
                        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} font-black text-white shadow-lg transition group-hover:rotate-6`}>
                            {initials}
                        </span>
                        <div>
                            <p className="font-black text-gray-900">{name}</p>
                            <p className="text-sm font-semibold text-[#15A1BF]">{role}</p>
                        </div>
                    </figcaption>
                </figure>
            ))}
        </div>
    </section>
);

export default TravelersReview;