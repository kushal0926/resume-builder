import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="hero-section">
            <svg
                className="absolute -z-10 w-screen -mt-40 md:mt-0"
                width="1440"
                height="676"
                viewBox="0 0 1440 676"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <rect
                    x="-92"
                    y="-948"
                    width="1624"
                    height="1624"
                    rx="812"
                    fill="url(#a)"
                />
                <defs>
                    <radialGradient
                        id="a"
                        cx="0"
                        cy="0"
                        r="1"
                        gradientUnits="userSpaceOnUse"
                        gradientTransform="rotate(90 428 292)scale(812)"
                    >
                        <stop
                            offset=".63"
                            stopColor="#372AAC"
                            stopOpacity="0"
                        />
                        <stop offset="1" stopColor="#372AAC" />
                    </radialGradient>
                </defs>
            </svg>
            <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-32">
                <h1 className="text-3xl">.moks</h1>

                <div className="hidden md:flex items-center gap-8 transition duration-500">
                    <a href="#" className="hover:text-slate-300 transition">
                        Home
                    </a>
                    <a
                        href="#features"
                        className="hover:text-slate-300 transition"
                    >
                        Features
                    </a>
                    <a
                        href="#contact"
                        className="hover:text-slate-300 transition"
                    >
                        Contact
                    </a>
                </div>

                <div className="hidden md:block space-x-3">
                    <Link href={"/"} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded-full">
                        Get started
                    </Link>
                    <Link href={"/login"} className="hover:bg-slate-300/20 transition px-6 py-2 border border-slate-400 rounded-full">
                        Login
                    </Link>
                </div>
            </nav>

            <div className="relative flex flex-col items-center justify-center text-sm px-4 md:px-16 lg:px-24 xl:px-32  text-white">
                <div className="absolute top-28 -z-1 left-1/4 size-72 bg-purple-600 blur-[300px]"></div>
                <div className="flex items-center mt-44"></div>
                <h1 className="text-5xl leading-17 md:text-6xl md:leading-21 font-medium max-w-3xl text-center">
                    Make your resume with{" "}
                    <span className="relative bg-linear-to-r from-purple-700 to-[#764de1] bg-clip-text text-transparent">
                        AI-powered
                    </span>
                    technology
                </h1>
                <p className="text-base text-center text-slate-200 max-w-lg">
                    Create, edit and download professional resumes with
                    AI-powered assistance.
                </p>
                <div className="flex items-center gap-4 mt-8">
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-7 h-11">
                        Get started
                    </button>
                    <button className="flex items-center gap-2 border border-purple-900 hover:bg-purple-950/50 transition rounded-full px-6 h-11">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-video-icon lucide-video"
                        >
                            <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
                            <rect x="2" y="6" width="14" height="12" rx="2" />
                        </svg>
                        <span>Watch demo</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
