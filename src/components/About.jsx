import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';
import resume from '../assets/pdf/ResumeAngel.pdf'
import handshake from '../assets/handshake.svg'
import tools from '../assets/tools.svg'
import speaker from '../assets/speaker.svg'
import js from '../assets/js.svg';
import html from '../assets/html.svg'
import ReactIcon from '../assets/react.svg'
import nodejs from '../assets/nodejs.svg'
import python from '../assets/python.svg'
import postgres from '../assets/postgres.svg'

const About = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const [texts, setTexts] = useState("")

    useEffect(() => {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    }, [isEnglish])
    return (
        <section id='about' className='about-me'>
            <h2 >{texts.aboutTitle}</h2>
            <p>{texts.aboutDescription}</p>
            <a href={resume} rel="noopener noreferrer" download className='cv-button'>{texts.resumeButton}</a>
            <h2 className='habilities'>{texts.softSkillsTitle}</h2>
            <div className='soft-skills-container'>
                <div className='skill-card'>
                    <img className='skill-img' src={handshake} alt="" />
                    <p>{texts.softSkillsTeamWork}</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={tools} alt="" />
                    <p>{texts.softSkillsTroubleSolutions}</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={speaker} alt="" />
                    <p>{texts.softSkillsComunication}</p>
                </div>
            </div>
            <h2 className='habilities'>Skills</h2>
            <h2 className='habilities'>{texts.techsTitle}</h2>
            <div className='soft-skills-container'>
                <div className='skill-card'>
                    <img className='skill-img' src={html} alt="" />
                    <p>HTML</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={js} alt="" />
                    <p>Javascript</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={ReactIcon} alt="" />
                    <p>React</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={nodejs} alt="" />
                    <p>NodeJs</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={python} alt="" />
                    <p>Python</p>
                </div>
                <div className='skill-card'>
                    <img className='skill-img' src={postgres} alt="" />
                    <p>Postgres</p>
                </div>
            </div>
        </section>
    );
};

export default About;