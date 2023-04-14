import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const AppNavBar = () => {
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
        <nav>
            <ul className="navbar">
                <li className="navbar-item"><a href="#home">{texts.navbarHome}</a></li>
                <div className="navbar-group">
                    <li className="navbar-item"><a href="">{texts.navbarAbout}</a></li>
                    <li className="navbar-item"><a href="#skills">{texts.navbarSkills}</a></li>
                    <li className="navbar-item"><a href="">{texts.navbarExperience}</a></li>
                    <li className="navbar-item"><a href="">{texts.navbarWork}</a></li>
                    <li className="navbar-item"><a href="">{texts.navbarContact}</a></li>
                </div>
            </ul>
        </nav>
    );
};

export default AppNavBar;