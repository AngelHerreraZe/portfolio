import React from 'react';

const UtilityBar = () => {

    return (
        <div className='utility-bar'>
            <a href="#home"><p className='nav-item'><i className='bx bxs-home'></i></p></a>
            <a href="#about"><p className='nav-item'><i className='bx bxs-user' ></i></p></a>
            <a href="#experience"><p className='nav-item'><i className='bx bx-book'></i></p></a>
            <a href="#work"><p className='nav-item'><i className='bx bx-briefcase-alt-2'></i></p></a>
            <a href="#contact"><p className='nav-item'><i className='bx bx-message-rounded-detail'></i></p></a>
        </div>
    );
};

export default UtilityBar;