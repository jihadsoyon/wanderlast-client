import { FaShieldAlt, FaCompass, FaHeadset } from 'react-icons/fa';

const features = [
    {
        icon: FaShieldAlt,
        title: 'Safe & Secure',
        text: 'Every booking is protected with encrypted payments and verified partners.',
        glow: 'from-cyan-400 to-sky-500',
    },
    {
        icon: FaCompass,
        title: 'Expert Guides',
        text: 'Local experts craft routes that go beyond the usual tourist map.',
        glow: 'from-teal-400 to-cyan-600',
    },
    {
        icon: FaHeadset,
        title: '24/7 Support',
        text: 'Real humans ready to help, wherever you are in the world.',
        glow: 'from-sky-400 to-indigo-500',
    },
];

const WhyChoose = () => (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-sky-50 py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4">
            <div className="mb-14 text-center">
                <p className="text-xs font-black uppercase tracking-[0.35em] text-[#15A1BF]">Our promise</p>
                <h2 className="mt-2 text-5xl font-black tracking-tight text-gray-900">Why Choose Wanderlust</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                {features.map(({ icon: Icon, title, text, glow }) => (
                    <div
                        key={title}
                        className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-xl shadow-cyan-100/60 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-200"
                    >
                        <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${glow} opacity-20 blur-2xl transition group-hover:opacity-50`} />

                        <span className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${glow} text-2xl text-white shadow-lg transition group-hover:rotate-12 group-hover:scale-110`}>
                            <Icon />
                        </span>

                        <h3 className="relative mt-6 text-2xl font-black text-gray-900">{title}</h3>
                        <p className="relative mt-3 leading-relaxed text-gray-500">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default WhyChoose;