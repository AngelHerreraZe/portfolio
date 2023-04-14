import React, { useEffect, useState } from 'react';
import image from '../assets/profile.jpg'
import twitter from '../assets/twitter.svg'
import instagram from '../assets/instagram.svg'
import linkedin from '../assets/linkedin.svg'
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Main = () => {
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
        <div className="home" id='home'>
        <aside className='home-left'>
          <h1>{texts.homeTitle}</h1>
          <h2>{texts.homeSubTitle}</h2>
          <p>Guadalajara, Jalisco, México</p>
          <div className='icons'>
            <a href="https://twitter.com/Angelherrera_z" target='_blank'> <img className='icon' src={twitter} alt="" /> </a>
            <a href="https://www.instagram.com/angelherrerazer/" target='_blank'> <img className='icon' src={instagram} alt="" /> </a>
            <a href="https://www.linkedin.com/in/angel-herrera-zer/" target='_blank'> <img className='icon' src={linkedin} alt="" /> </a>
          </div>
        </aside>
        <img className='home-right home-img' src={image} alt="" />
      </div>
    );
};

export default Main;