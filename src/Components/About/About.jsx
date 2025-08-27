import React from 'react';
import './About.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import profile_img from '../../assets/profile_img.jpg'

const About = () => {
    return (
        <div id='about'
        className='about'>
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>I am an experienced Frontend Developer with over 2 years of experience in prestigious organisation, contributing to their success and growth</p>
                        <p>My passion for frontend development is not only really massive but also my fav</p>
                    </div>
                    {/* Container for skill bars */}
                    <div className="about-skills">
                        <div className="about-skill">
                            <p>HTML & CSS</p>
                            {/* Replaced <hr> with a div for the skill bar */}
                            <div className="skill-bar" style={{ width: "90%" }}></div>
                        </div>
                        <div className="about-skill">
                            <p>React JS</p>
                            <div className="skill-bar" style={{ width: "85%" }}></div>
                        </div>
                        <div className="about-skill">
                            <p>JavaScript</p>
                            <div className="skill-bar" style={{ width: "80%" }}></div>
                        </div>
                        <div className="about-skill">
                            <p>Next JS</p>
                            <div className="skill-bar" style={{ width: "75%" }}></div>
                        </div>
                    </div>
                    {/* Achievements section - corrected nesting */}
                    <div className="about-achievements">
                        <div className="about-achievement">
                            <h1>10+</h1>
                            <p>YEARS OF EXPERIENCE</p>
                        </div>
                        <hr />
                        <div className="about-achievement">
                            <h1>90+</h1>
                            <p>PROJECTS COMPLETED</p>
                        </div>
                        <hr />
                        <div className="about-achievement">
                            <h1>15+</h1>
                            <p>HAPPY CLIENTS</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;