import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../common/title-header";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const muscleMechanicsRef = useRef<HTMLDivElement>(null);
    const intervuRef = useRef<HTMLDivElement>(null);
    const addLearnRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Animation for the main section
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        );

        // Animations for each app showcase
        const cards = [muscleMechanicsRef.current, intervuRef.current, addLearnRef.current];

        cards.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom-=100",
                    },
                }
            );
        });
    }, []);

    return (
        <div
            className="px-5 md:px-20 py-10 md:py-20 md:pb-10"
            id='projects'
        >

            <TitleHeader
                title='My Recent Work'
                sub='🚀 Things I’ve Built Recently'
            />

            <div
                ref={sectionRef}
                className='app-showcase my-20 w-full flex items-center justify-center'
            >
                <div className="w-full">
                    <div className="showcaseLayout flex xl:flex-row flex-col gap-10 justify-between">

                        <div ref={muscleMechanicsRef} className="first-project-wrapper flex flex-col xl:w-[60%]">
                            <div className="image-wrapper w-full aspect-[4/3] relative rounded-xl overflow-hidden">
                                <img
                                    className="w-full h-full object-cover rounded-xl"
                                    src="/images/muscle-mechanics-mockup.jpeg"
                                    alt="MuscleMechanics Mockup"
                                />
                            </div>
                            <div className="text-content space-y-5 mt-5">
                                <Link
                                    href={"https://dev-api.musclemechanics.fitness/store/download/"}
                                    target="_blank"
                                >
                                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white transition-colors duration-300 hover:text-accent-blue">
                                        {"MuscleMechanics: A Biomechanics-Driven Fitness & Coaching Platform"}
                                    </h2>
                                </Link>
                                <p className="text-white-600 md:text-xl">
                                    Biomechanics-driven fitness platform with an offline-first React Native app, 3D muscle viewer, and coach dashboard.
                                </p>
                            </div>
                        </div>

                        <div className="project-list-wrapper flex md:flex-row flex-col xl:flex-col gap-10 xl:w-[40%] overflow-hidden">
                            <div className="project" ref={intervuRef}>
                                <div className="image-wrapper w-full aspect-[16/10] relative rounded-xl border border-white/10 bg-black-200 xl:px-5 2xl:px-12 py-0">
                                    <img
                                        className="w-full h-full object-contain rounded-xl"
                                        src="/images/intervu-mockup.png"
                                        alt="InterVu Mockup"
                                    />
                                </div>
                                <Link href={"https://github.com/DevanshSK/InterVu"} target="_blank">
                                    <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mt-5 text-white transition-colors duration-300 hover:text-accent-blue">InterVu - Conducting Interviews Made Simple</h2>
                                </Link>
                            </div>

                            <div className="project" ref={addLearnRef}>
                                <div className="image-wrapper w-full aspect-[16/10] relative rounded-xl border border-white/10 bg-black-200 xl:px-5 2xl:px-12 py-0">
                                    <img
                                        className="w-full h-full object-contain rounded-xl"
                                        src="/images/add-learn-mockup.png"
                                        alt="ADD Learn mockup"
                                    />
                                </div>
                                <Link href={"https://github.com/DevanshSK/add-learn"} target="_blank">
                                    <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mt-5 text-white transition-colors duration-300 hover:text-accent-blue">ADD Learn - An Online E-Learning Platform</h2>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects