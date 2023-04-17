import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Footer = () => {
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
        <div className='footer'>
            <p className='footer-text title'>Angel</p>
            <div className='footer-menu'>
                <a href=""><p className='footer-text item'>{texts.aboutTitle}</p></a>
                <a href=""><p className='footer-text item'>{texts.workTitle}</p></a>
                <a href=""><p className='footer-text item'>{texts.experienceTitle}</p></a>
            </div>
            <div className='footer-icons-container'>
                <a href="mailto:angelherrera1996@gmail.com"><i className='bx bx-envelope bx-sm footer-icon'></i></a>
                <a href="https://www.linkedin.com/in/angel-herrera-zer/" target='_blank'> <i className='bx bxl-linkedin bx-sm footer-icon' ></i> </a>
            </div>
            <p className='footer-text copy'>{texts.footerCopy}</p>
        </div>
    );
};

export default Footer;