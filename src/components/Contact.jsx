import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';
import { useForm } from 'react-hook-form';

const Contact = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const [texts, setTexts] = useState("")
    const {handleSubmit} = useForm();
    useEffect(() => {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    }, [isEnglish]);
    return (
        <div className='contact-container'>
            <h2>{texts.contactTitle}</h2>
            <div className='contact-container-subsection'>
                <div className='contact-modal'>
                    <h2>Talk to me</h2>
                    <div className='contact-card'>
                        <p> <i class='bx bx-envelope bx-md'></i> </p>
                        <p> Email </p>
                        <p> angelherrera1996@gmail.com </p>
                        <a href=""> <p>Write me </p> </a>
                    </div>
                    <div className='contact-card'>
                        <p> <i class='bx bx-envelope bx-md'></i> </p>
                        <p> Email </p>
                        <p> angelherrera1996@gmail.com </p>
                        <a href=""> <p>Write me </p> </a>
                    </div>
                    <div className='contact-card'>
                        <p> <i class='bx bx-envelope bx-md'></i> </p>
                        <p> Email </p>
                        <p> angelherrera1996@gmail.com </p>
                        <a href=""> <p>Write me </p> </a>
                    </div>
                </div>
                <form onSubmit={handleSubmit(submit)}>

                </form>
            </div>
        </div>
    );
};

export default Contact;