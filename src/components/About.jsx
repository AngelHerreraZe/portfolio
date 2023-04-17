import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';
import resume from '../assets/pdf/ResumeAngel.pdf'

const About = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const [texts, setTexts] = useState("")
  
    useEffect(()=> {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    },[isEnglish])
    return (
        <div className='about-me' id='about'>
            <h2>{texts.aboutTitle}</h2>
            <p>{texts.aboutDescription}</p>
            <a href={resume} rel="noopener noreferrer" download className='cv-button'>{texts.resumeButton}</a>
        </div>
    );
};

export default About;