import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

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
        <div className='about-me'>
            <h2>{texts.aboutTitle}</h2>
            <p>{texts.aboutDescription}</p>
        </div>
    );
};

export default About;