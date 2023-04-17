import React, { useEffect, useState } from 'react';
import ecommerceJavascript from '../assets/EcommerceJavascript.png'
import ecommerceReact from '../assets/ecommerceReact.png'
import pokedex from '../assets/pokedex.png'
import rickandmorty from '../assets/rickandmorty.png'
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Work = () => {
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
        <section id='work' className='work-container'>
            <h2 className='work-title'>{texts.workTitle}</h2>
            <div className='work-item'>
                <p>Ecommerce</p>
                <a href="https://ecommerce-angel-isaias.netlify.app/" target='_blank'> <img className='work-img' src={ecommerceJavascript} alt="" /> <p className='work-text'>{texts.workLiveDemo} <i className='bx bx-right-arrow-alt bx-md'></i> </p> </a>
                <p>Javascript Vanilla</p>
            </div>
            <div className='work-item'>
                <p>Rick and Morty</p>
                <a href="https://rickandmortyahz.netlify.app/" target='_blank'> <img className='work-img' src={rickandmorty} alt="" /> <p className='work-text'>{texts.workLiveDemo} <i className='bx bx-right-arrow-alt bx-md'></i> </p> </a>
                <p>React</p>
            </div>
            <div className='work-item'>
                <p>Pokedex</p>
                <a href="https://pokedex-app-ahz-ihg.netlify.app/#/pokedex" target='_blank'> <img className='work-img' src={pokedex} alt="" /> <p className='work-text'>{texts.workLiveDemo} <i className='bx bx-right-arrow-alt bx-md'></i> </p> </a>
                <p>React</p>
            </div>
            <div className='work-item'>
                <p>Ecommerce</p>
                <a href="https://libre-mercadeo.netlify.app/" target='_blank'> <img className='work-img' src={ecommerceReact} alt="" /> <p className='work-text'>{texts.workLiveDemo} <i className='bx bx-right-arrow-alt bx-md'></i> </p> </a>
                <p>React + Bootstrap</p>
            </div>
        </section>
    );
};

export default Work;