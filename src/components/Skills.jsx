import React, { useEffect, useState } from 'react';
import js from '../assets/js.svg';
import html from '../assets/html.svg'
import ReactIcon from '../assets/react.svg'
import nodejs from '../assets/nodejs.svg'
import python from '../assets/python.svg'
import postgres from '../assets/postgres.svg'
import handshake from '../assets/handshake.svg'
import tools from '../assets/tools.svg'
import speaker from '../assets/speaker.svg'
import handshakeWite from '../assets/handshake-white.svg'
import toolsWhite from '../assets/tools-white.svg'
import speakerWhite from '../assets/speaker-white.svg'
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Skills = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const isDark = useSelector(state => state.isDark);
    const [texts, setTexts] = useState("")
    useEffect(() => {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    }, [isEnglish])

    useEffect(() => {
        if (isDark === true) {
            document.body.classList.add("dark")
        } else {
            document.body.classList.remove("dark")
        }
    }, [isDark])

    console.log(isDark);
    return (
        <div id='skills' className='skills-container'>
            <div className='habilities'>
                <h2>{texts.softSkillsTitle}</h2>
            </div>
            <div className='skill-card'>
                {isDark ? <img className='skill-img' src={handshakeWite} alt="" /> : <img className='skill-img' src={handshake} alt="" />}
                <p>{texts.softSkillsTeamWork}</p>
            </div>
            <div className='skill-card'>
                {isDark ? <img className='skill-img' src={toolsWhite} alt="" /> : <img className='skill-img' src={tools} alt="" />}
                <p>{texts.softSkillsTroubleSolutions}</p>
            </div>
            <div className='skill-card'>
            {isDark ? <img className='skill-img' src={speakerWhite} alt="" /> : <img className='skill-img' src={speaker} alt="" />}
                <p>{texts.softSkillsComunication}</p>
            </div>
            <div className='habilities'>
                <h2>{texts.techsTitle}</h2>
            </div>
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
    );
};

export default Skills;