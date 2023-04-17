import React from 'react';

const UtilityBar = () => {

    return (
        <div className='utility-bar'>
            <a href="#home" className={activeLink === 'section1' ? 'active-link' : ''}><p className='nav-item'><i className='bx bxs-home'></i></p></a>
            <a href="#about" className={activeLink === 'section2' ? 'active-link' : ''}><p className='nav-item'><i className='bx bxs-user' ></i></p></a>
            <a href="#experience" className={activeLink === 'section3' ? 'active-link' : ''}><p className='nav-item'><i className='bx bx-book'></i></p></a>
            <a href="#work" className={activeLink === 'section4' ? 'active-link' : ''}><p className='nav-item'><i className='bx bx-briefcase-alt-2'></i></p></a>
            <a href="#contact" className={activeLink === 'section5' ? 'active-link' : ''}><p className='nav-item'><i className='bx bx-message-rounded-detail'></i></p></a>
        </div>
    );
};

export default UtilityBar;