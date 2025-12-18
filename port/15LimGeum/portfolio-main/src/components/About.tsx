import React from 'react';
import {useTranslation} from 'react-i18next';

const About: React.FC = () => {
    const {t} = useTranslation();

    return (
        <section
        id="about"
        className="container py-5"
        data-aos="fade-up">
            <div className="row">
                <div
                className="col-md-6"
                data-aos="fade-right"
                data-aos-delay="100"
                >
                    <h2>{t('About Me')}</h2>
                    <p>아이디어를 현실로 만드는 개발자입니다.</p>
                    <p>사용자 경험을 우선으로 생각하며 끊임없이 성장하고 도전하는 것을 즐깁니다. 다양한 프로젝트를 통해 쌓은 경험과 기술을 바탕으로 더 나은 세상을 만드는 데 기여하고자 합니다.</p>
                </div>
                <div
                className="col-md-6"
                data-aos="fade-left"
                data-aos-delay="200"
                >
                    <h2>{t('Skills')}</h2>
                    <ul>
                        <li>Python & PySide6 & WebSocket</li>
                        <li>C</li>
                        <li>HTML5 & CSS3 & Javascript</li>
                        <li>React & TailwindCSS & Typescript</li>
                        <li>Swift & SwiftUI & UIKit</li>
                        <li>Git & Github</li>
                        <li>Figma, Notion</li>
                        <li>Vercel, Netlify</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
