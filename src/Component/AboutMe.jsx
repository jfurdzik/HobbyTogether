import React from "react";
const AboutMe = () => {
    return (
        <section className="max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
    <div className="about-me hidden sm:block absolute right-10 top-72 w-screen bg-pattern-2 bg-cover bg-center md:-right-0 xl:-top-20" style={{
        maxWidth: '50%',
        maxHeight: '50%',
        /* Ensures a square shape */
        borderRadius: '50%', /* Creates curved corners for the square */
        overflow: 'hidden'
    }}/>
            <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
                <img
                  src="/mirna.png"
                  alt="profile pic"
                  width={300}
                  height={300}
                  className="absolute left-[-5px] top-[-30px] w-10 lg:w-[40px]"
                />
                <h1 className="bold-52 lg:bold-88">Profile</h1>
                <h2 className="bold-26 lg:bold-42">Mirna Ahmed</h2>
                <h3 className="bold-20 lg:bold-26">Bio</h3>
                <p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
                Hi! I am Mirna, I am a computer science junior at UB. I love Art and drawing, which made me decide to go for software engineering to use code with art. I am currently an intern at Quattron Kids as front-end developer. I also love kickboxing, weightlifting, and jewelry making. I am currently the president of IBM Z club, and I am working on getting an internship at IBM soon. I am half Egyptian, half Turkish. I know 4 languages and yes I don’t know Turkish :), I know Arabic, French, English, and Korean.
                </p>
                </div>
            <div>

            </div>
                </section>
    );
};

export default AboutMe;