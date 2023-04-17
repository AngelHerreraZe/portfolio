import React, { useEffect, useState } from 'react';
import anexa from '../assets/anexaIcon.png'
import cti from '../assets/CTIIcon.png'
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Experience = () => {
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
        <section id='experience' className='experience-body'>
            <h2>{texts.experienceTitle}</h2>
            <div className='experience-item'>
                <a href="https://www.anexabpo.com/" target='_blank' > <img className='experience-item-img' src={anexa} alt=""/> </a>
                <h2>{texts.experiencePositionAnexa}</h2>
                <p>{texts.experienceTimeAnexa}</p>
                <p>{texts.experienceDescriptionAnexa}</p>
            </div>
            <div className='experience-item'>
                <a href="https://www.cticall.com.mx/" target='_blank'> <img className='experience-item-img' src={cti} alt="" /> </a>
                <h2>{texts.experiencePositionCti}</h2>
                <p>{texts.experienceTimeCti}</p>
                <p>{texts.experienceDescriptionCti}</p>
            </div>
        </section>
    );
};

export default Experience;