import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIsEnglishThunk } from '../store/slices/language.slice';
import { setIsDarkThunk } from '../store/slices/isDark.slice';

const UtilityBar = () => {
    const dispatch = useDispatch();
    const isEnglish = useSelector(state => state.isEnglish)
    const isDark = useSelector(state => state.isDark)

    return (
         <div className='utility-bar'>
            {isEnglish ? <div className='btn-language' onClick={()  => dispatch(setIsEnglishThunk(false))}>🇪🇸</div> : <div className='btn-language' onClick={()  => dispatch(setIsEnglishThunk(true))}>🇬🇧</div>}            
            {isDark ? <i onClick={()  => dispatch(setIsDarkThunk(false))} style={{fontSize: "48px"}} className='bx bx-sun color'></i>: <i onClick={()  => dispatch(setIsDarkThunk(true))} style={{fontSize: "48px"}} className='bx bx-moon color'></i>}   
        </div>
    );
};

export default UtilityBar;