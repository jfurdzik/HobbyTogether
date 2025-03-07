import React from "react";
import guidestyles from "./styleguide.module.css";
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
                  src="/src/pages/profiles/Mirna/assets/image.jpg"
                  alt="profile pic"
                  width={300}
                  height={300}
                  className="absolute left-[-5px] top-[-30px] w-10 lg:w-[40px]"
                />
                <h1 className="bold-52 lg:bold-88">Profile</h1>
                <h2 className="bold-26 lg:bold-42"></h2>
                <h3 className="bold-20 lg:bold-26">Bio</h3>
                <p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
                </p>
                </div>
            <div>

            </div>
                </section>
    );
};

export default AboutMe;