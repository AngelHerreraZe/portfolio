import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import languages from '../utils/languages';

const Contact = () => {
    const isEnglish = useSelector(state => state.isEnglish);
    const [texts, setTexts] = useState("")
    useEffect(() => {
        if (isEnglish === true) {
            setTexts(languages[0].en)
        } else {
            setTexts(languages[0].es)
        }
    }, [isEnglish]);
    return (
        <div>
            <h2>{texts.contactTitle}</h2>
        </div>
    );
};

export default Contact;