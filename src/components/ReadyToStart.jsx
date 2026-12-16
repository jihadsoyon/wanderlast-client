import Image from 'next/image';
import Link from 'next/link';
import { IoArrowForward } from 'react-icons/io5';

const ReadyToStart = () => (
    <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] px-8 py-20 text-center text-white shadow-[0_40px_80px_-20px_rgba(21,161,191,0.6)]">
            {/* Background: only the image, always centered */}
            <Image
                src="/assets/CTA.png"
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="-z-10 object-cover object-center"
            />

            <div className="relative drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                <p className="text-xs font-black uppercase tracking-[0.35em] text-cyan-200">
                    Your journey starts here
                </p>
                <h2 className="mx-auto mt-4 max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-6xl">
                    Ready To Start Your Journey?
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg text-white">
                    Join thousands of travelers exploring the world with Wanderlust.
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                    <Link
                        href="/signup"
                        className="flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-[#0F7D93] shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
                    >
                        Get Started <IoArrowForward />
                    </Link>
                    <Link
                        href="/destinations"
                        className="rounded-full border-2 border-white/70 px-8 py-4 font-bold text-white transition hover:bg-white/15"
                    >
                        Browse Destinations
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

export default ReadyToStart;