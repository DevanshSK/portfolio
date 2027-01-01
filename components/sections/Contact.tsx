"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Silk from "../common/backgrounds/Silk";
import SpecularButton from "../common/SpecularButton/SpecularButton";
import { useLiquidGlass } from "../common/liquid-glass/useLiquidGlass";
import Link from "next/link";
import toast from "react-hot-toast";
import {
    ArrowUp,
    ArrowUpRight,
    Check,
    Copy,
    Github,
    Linkedin,
    LoaderCircle,
    Mail,
    MapPin,
    Send,
    Twitter,
} from "lucide-react";

interface FormType {
    name: string;
    email: string;
    message: string;
}

const inputClass =
    "w-full rounded-lg border border-white/10 bg-black-100/60 px-3 py-2 text-sm text-white placeholder:text-white/25 outline-none transition-all duration-300 focus:border-accent-blue/50 focus:bg-black-100/80 focus:ring-4 focus:ring-accent-blue/10 sm:rounded-xl sm:px-4 sm:py-3 sm:text-[15px]";

const socials = [
    { name: "GitHub", href: "https://github.com/DevanshSK", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/devanshsk/", icon: Linkedin },
    { name: "Twitter", href: "https://x.com/devansh_sk", icon: Twitter },
];

const Contact = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const badgeGlassRootRef = useRef<HTMLSpanElement>(null);
    const badgeGlassRef = useRef<HTMLSpanElement>(null);
    const emailGlassRootRef = useRef<HTMLDivElement>(null);
    const emailGlassRef = useRef<HTMLButtonElement>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [isCopied, setIsCopied] = useState<boolean>(false);
    const [form, setForm] = useState<FormType>({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = ({ target: { name, value } }: { target: { name: string; value: string } }) => {
        setForm({ ...form, [name]: value });
    };

    useLiquidGlass(badgeGlassRootRef, [
        {
            ref: badgeGlassRef,
            config: {
                cornerRadius: 999,
                zRadius: 6,
                blurAmount: 0.25,
                refraction: 0.5,
                chromAberration: 0.04,
                edgeHighlight: 0.3,
                specular: 0.35,
                fresnel: 1,
                opacity: 0.95,
                saturation: 0.15,
                tintStrength: 0.12,
                brightness: 0,
                shadowOpacity: 0.1,
                shadowSpread: 3,
            },
        },
    ]);

    useLiquidGlass(emailGlassRootRef, [
        {
            ref: emailGlassRef,
            config: {
                cornerRadius: 16,
                zRadius: 12,
                blurAmount: 0.15,
                refraction: 0.45,
                chromAberration: 0.03,
                edgeHighlight: 0.28,
                specular: 0.3,
                fresnel: 1,
                opacity: 0.96,
                saturation: 0.15,
                tintStrength: 0.1,
                brightness: 0,
                shadowOpacity: 0.16,
                shadowSpread: 5,
            },
        },
    ]);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText("work.devanshsk@gmail.com");
            setIsCopied(true);
            toast.success("Email copied to clipboard.");
            setTimeout(() => setIsCopied(false), 2000);
        } catch {
            toast.error("Couldn't copy email.");
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
                {
                    from_name: form.name,
                    to_name: "Devansh",
                    from_email: form.email,
                    to_email: "work.devanshsk+portfolio@gmail.com",
                    message: form.message,
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_ID
            );

            setLoading(false);
            toast.success("Message sent successfully.");
            setForm({
                email: "",
                name: "",
                message: "",
            });
        } catch (error) {
            setLoading(false);
            console.log(error);
            toast.error("Something went wrong.");
            setForm({
                email: "",
                name: "",
                message: "",
            });
        }
    };

    // Scroll reveal for mobile/tablet (desktop uses the fixed curtain reveal)
    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();
        mm.add(
            "(max-width: 1279px) and (prefers-reduced-motion: no-preference)",
            () => {
                gsap.fromTo(
                    cardRef.current,
                    { opacity: 0, y: 48, scale: 0.985 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.9,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: cardRef.current,
                            start: "top 92%",
                            once: true,
                        },
                    }
                );
            }
        );

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="relative text-white xl:h-screen"
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        >
            {/* Reveal wrapper: full-screen scrollable panel below desktop, fixed curtain reveal at xl */}
            <div className="relative flex h-[100svh] w-full flex-col overflow-y-auto overflow-x-hidden lg:h-auto lg:min-h-screen lg:overflow-visible xl:fixed xl:bottom-0 xl:left-0 xl:h-screen">
                {/* Existing Silk background */}
                <div className="absolute inset-0 -z-10">
                    <Silk
                        speed={5}
                        scale={0.5}
                        color="#00fcfe"
                        noiseIntensity={1}
                        rotation={1.63}
                    />
                </div>

                <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-3 py-3 sm:px-5 sm:py-5 md:px-20 lg:py-28 xl:py-16">
                    <div
                        ref={cardRef}
                        className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-black-200/90 p-3.5 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:rounded-[2rem] sm:p-8 lg:block lg:h-auto lg:p-10 [@media(max-height:620px)_and_(max-width:1023px)]:p-3"
                    >
                        <div className="grid flex-1 grid-cols-1 content-center items-start gap-3 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

                            {/* Left: Intro + contact details */}
                            <div className="flex flex-col items-start">
                                <span ref={badgeGlassRootRef} className="relative inline-flex">
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-0 overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(120deg,#0d2f33_0%,#0a1114_50%,#0f3036_100%)]"
                                    >
                                        <span className="absolute -left-1 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-accent-blue/30 blur-md" />
                                    </span>
                                    <span
                                        ref={badgeGlassRef}
                                        className="relative isolate inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 sm:px-4 sm:py-2 sm:text-sm"
                                    >
                                        <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-blue opacity-75" />
                                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-blue sm:h-2 sm:w-2" />
                                        </span>
                                        Available for new projects
                                    </span>
                                </span>

                                <h1 className="mt-2.5 text-[28px] font-semibold leading-[1.08] tracking-tight sm:mt-6 sm:text-5xl xl:text-6xl">
                                    Let&apos;s build
                                    <span className="block bg-gradient-to-r from-accent-blue via-sky-300 to-white bg-clip-text pb-1.5 text-transparent sm:pb-2">
                                        something great.
                                    </span>
                                </h1>

                                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/60 sm:mt-5 sm:text-base md:text-lg [@media(max-height:620px)_and_(max-width:1023px)]:hidden">
                                    Have an idea? Let&apos;s make it happen.
                                </p>

                                <div ref={emailGlassRootRef} className="relative mt-2.5 w-full max-w-sm sm:mt-6">
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(115deg,#0e2f33_0%,#0a1114_45%,#0d2a2f_75%,#081012_100%)] sm:rounded-2xl"
                                    >
                                        <div className="absolute -left-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-accent-blue/25 blur-lg" />
                                        <div className="absolute right-6 top-0 h-8 w-8 rounded-full bg-sky-300/20 blur-lg" />
                                    </div>
                                    <button
                                        ref={emailGlassRef}
                                        type="button"
                                        onClick={handleCopyEmail}
                                        aria-label="Copy email address"
                                        className="group relative isolate flex w-full items-center justify-between gap-3 rounded-xl px-3 py-1.5 text-left sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-3.5"
                                    >
                                        <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue transition-colors duration-300 group-hover:bg-accent-blue group-hover:text-black-100 sm:h-10 sm:w-10 sm:rounded-xl">
                                                <Mail className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                                            </span>
                                            <span className="min-w-0">
                                                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 sm:text-[11px]">
                                                    Email me at
                                                </span>
                                                <span className="block truncate text-xs font-medium text-white/90 sm:text-base">
                                                    work.devanshsk@gmail.com
                                                </span>
                                            </span>
                                        </span>
                                        {isCopied ? (
                                            <Check className="h-3.5 w-3.5 shrink-0 text-accent-blue sm:h-4 sm:w-4" />
                                        ) : (
                                            <Copy className="h-3.5 w-3.5 shrink-0 text-white/50 transition-colors group-hover:text-accent-blue sm:h-4 sm:w-4" />
                                        )}
                                    </button>
                                </div>

                                <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3 [@media(max-height:620px)_and_(max-width:1023px)]:hidden">
                                    {socials.map(({ name, href, icon: Icon }) => (
                                        <Link
                                            key={name}
                                            href={href}
                                            target="_blank"
                                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-white/70 backdrop-blur transition-all duration-300 hover:border-accent-blue/40 hover:text-accent-blue sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                                        >
                                            <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                            {name}
                                        </Link>
                                    ))}
                                </div>

                                <p className="mt-2 flex items-center gap-2 text-[11px] text-white/40 sm:mt-5 sm:text-sm">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-blue/70 sm:h-4 sm:w-4" />
                                    Based in Bengaluru, Karnataka — working worldwide
                                </p>
                            </div>

                            {/* Right: Contact form */}
                            <div className="relative w-full border-t border-white/10 pt-3 sm:pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                                <div className="relative">
                                    <div className="mb-2.5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue sm:h-10 sm:w-10 sm:rounded-xl">
                                            <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                                        </span>
                                        <div>
                                            <h2 className="text-[13px] font-semibold text-white sm:text-lg">
                                                Send me a message
                                            </h2>
                                            <p className="hidden text-xs text-white/40 sm:block sm:text-sm">
                                                I&apos;ll get back to you as soon as I can.
                                            </p>
                                        </div>
                                    </div>

                                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-5">
                                        <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
                                            <label className="block">
                                                <span className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 sm:mb-2 sm:text-[11px]">
                                                    Name
                                                </span>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    required
                                                    autoComplete="name"
                                                    className={inputClass}
                                                    placeholder="John Doe"
                                                />
                                            </label>
                                            <label className="block">
                                                <span className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 sm:mb-2 sm:text-[11px]">
                                                    Email
                                                </span>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    required
                                                    autoComplete="email"
                                                    className={inputClass}
                                                    placeholder="john@doe.com"
                                                />
                                            </label>
                                        </div>

                                        <label className="block">
                                            <span className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 sm:mb-2 sm:text-[11px]">
                                                Message
                                            </span>
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                required
                                                rows={3}
                                                className={`${inputClass} h-16 resize-none sm:h-auto`}
                                                placeholder="Tell me a little about your project..."
                                            />
                                        </label>

                                        <SpecularButton
                                            type="submit"
                                            disabled={loading}
                                            size="md"
                                            radius={12}
                                            tint="#00fcfe"
                                            tintOpacity={0.9}
                                            blur={8}
                                            textColor="#010103"
                                            lineColor="#E4ECFF"
                                            baseColor="#0f5f63"
                                            intensity={1}
                                            idleIntensity={0.4}
                                            shineSize={12}
                                            shineFade={30}
                                            thickness={1.2}
                                            glow={0.85}
                                            className="group w-full !py-2.5 !text-xs font-semibold uppercase tracking-wide disabled:cursor-not-allowed sm:!py-3.5 sm:!text-base"
                                        >
                                            {loading ? (
                                                <>
                                                    Sending...
                                                    <LoaderCircle className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
                                                </>
                                            )}
                                        </SpecularButton>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <footer className="mt-2.5 flex flex-col-reverse items-center justify-between gap-1.5 border-t border-white/10 pt-2.5 sm:mt-8 sm:flex-row sm:gap-4 sm:pt-5 [@media(max-height:620px)_and_(max-width:1023px)]:mt-2 [@media(max-height:620px)_and_(max-width:1023px)]:pt-2">
                            <p className="text-[10px] text-white/40 sm:text-sm">
                                © {new Date().getFullYear()} Devansh Singh Kushwah. All rights reserved.
                            </p>
                            <div className="flex items-center gap-5">
                                <a
                                    href="#home"
                                    className="group inline-flex items-center gap-1.5 text-[10px] text-white/50 transition-colors hover:text-accent-blue sm:gap-2 sm:text-sm"
                                >
                                    Back to top
                                    <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
                                </a>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
