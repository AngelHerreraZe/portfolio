import React, { useEffect, useState } from 'react';
import image from '../assets/profile.png'
import twitter from '../assets/twitter.svg'
import instagram from '../assets/instagram.svg'
import linkedin from '../assets/linkedin.svg'
import { useDispatch, useSelector } from 'react-redux';
import languages from '../utils/languages';
import { setIsDarkThunk } from '../store/slices/isDark.slice';
import { setIsEnglishThunk } from '../store/slices/language.slice';

const Main = () => {
  const isEnglish = useSelector(state => state.isEnglish);
  const isDark = useSelector(state => state.isDark)
  const [texts, setTexts] = useState("")
  const dispatch = useDispatch();

  useEffect(() => {
    if (isEnglish === true) {
      setTexts(languages[0].en)
    } else {
      setTexts(languages[0].es)
    }
    if (isDark === false) {
      document.body.classList.add("light")
    } else {
      document.body.classList.remove("light")
    }
  }, [isEnglish, isDark])

  return (
    <div className="home" id='home'>
      <nav>
        <ul className="navbar">
          <li className="navbar-item"><a href="#">{texts.navbarHome}</a></li>
          <div className='navbar-group'>
            {isDark ? <i onClick={() => dispatch(setIsDarkThunk(false))} style={{ fontSize: "24px" }} className='bx bx-sun color'></i> : <i onClick={() => dispatch(setIsDarkThunk(true))} style={{ fontSize: "24px" }} className='bx bx-moon color'></i>}
            {isEnglish ? <div className='btn-language' onClick={() => dispatch(setIsEnglishThunk(false))}>🇪🇸</div> : <div className='btn-language' onClick={() => dispatch(setIsEnglishThunk(true))}>🇬🇧</div>}
          </div>
        </ul>
      </nav>
      <main className='home-info'>
        <p>{texts.greetings}</p>
        <h1>{texts.Name}</h1>
        <p>{texts.homeSubTitle}</p>
        <p>Guadalajara, Jalisco, México</p>
        <div className='icons-container'>
          <a href="https://twitter.com/Angelherrera_z" target='_blank'> <i class='bx bxl-twitter bx-md icon' ></i> </a>
          <a href="https://github.com/AngelHerreraZe" target='_blank'> <i className='bx bxl-github bx-md icon' ></i> </a>
          <a href="https://www.linkedin.com/in/angel-herrera-zer/" target='_blank'> <i className='bx bxl-linkedin bx-md icon' ></i> </a>
        </div>
        <img src={image} className='home-img' alt="" />
      </main>
    </div>
  );
};

export default Main;