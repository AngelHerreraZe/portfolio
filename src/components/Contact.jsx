import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const [texts, setTexts] = useState("")
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        emailjs.sendForm('service_8si0sx6', 'portfolio', form.current, 'Sberm3pw2WN7VePxC')
            .then(() => alert("Gracias por ponerte en contacto."));
    }

    useEffect(() => {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    }, [isEnglish]);

    return (
        <section id='contact' className='contact-container'>
            <h2 className='form-title'>{texts.contactTitle}</h2>
            <div className='contact-container-subsection'>
                <div className='contact-modal'>
                    <h2 className='form-title'>Talk to me</h2>
                    <div className='contact-card'>
                        <p className='p-contact'> <i className='bx bx-envelope bx-md'></i> </p>
                        <p className='p-contact'> Email </p>
                        <p className='p-contact'> angelherrera1996@gmail.com </p>
                        <a href="mailto:angelherrera1996@gmail.com"> <p className='a-contact'>Write me <i className='bx bx-right-arrow-alt bx-'></i> </p> </a>
                    </div>
                    <div className='contact-card'>
                        <p className='p-contact'> <i className='bx bxl-telegram bx-md'></i> </p>
                        <p className='p-contact'> Telegram </p>
                        <p className='p-contact'> @AngelHeZe </p>
                        <a href="https://t.me/angelHeZe" target='_blank'> <p className='a-contact'>Write me <i className='bx bx-right-arrow-alt'></i> </p> </a>
                    </div>
                    <div className='contact-card'>
                        <p className='p-contact'> <i className='bx bxl-linkedin bx-md'></i> </p>
                        <p className='p-contact'> LinkedIn </p>
                        <p className='p-contact linkedin'> linkedin.com/in/angel-herrera-zer/ </p>
                        <a href="https://www.linkedin.com/in/angel-herrera-zer/" target='_blank'> <p className='a-contact'>Write me <i className='bx bx-right-arrow-alt'></i> </p> </a>
                    </div>
                </div>
                <form className='form' ref={form} onSubmit={sendEmail}>
                    <h2 className='form-title'>Write me your project</h2>
                    <p>Name</p>
                    <input className="input" type="text" name="user_name" />
                    <p>Email</p>
                    <input className="input" type="email" name="user_email" />
                    <p>Message</p>
                    <textarea className="input-message" name="message" />
                    <input className='send-button' type="submit" value="Send Message" />
                </form>
            </div>
        </section>
    );
};

export default Contact;