import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';

const Experience: React.FC = () => {
    const {t} = useTranslation();

    const [sortKey, setSortKey] = useState < 'date' | 'content' | 'result' > (
        'date'
    );
    const [sortOrder, setSortOrder] = useState < 'asc' | 'desc' > ('desc');

    const experience = [
        {
            date: '2025.07.04',
            content: '정보처리기능사 합격',
            result: ''
        }, {
            date: '2025.04.11',
            content: 'solved.ac 플래티넘',
            result: '558 Solved / Platinum V 1674'
        }, {
            date: '2024.10.12',
            content: 'Topcit 3수준',
            result: '400점'
        }, {
            date: '2024.01',
            content: 'Winter School 참여',
            result: 'UIKit 기술 습득'
        }, {
            date: '2023.12.19',
            content: '교내 알고리즘 대회',
            result: '동상'
        }, {
            date: '2023.07~11',
            content: '나르샤 프로젝트 개발 & ICT 출품',
            result: '온라인과 오프라인을 잇는 RSNS - Ubi'
        }, {
            date: '2023.06',
            content: 'solved.ac 골드 달성',
            result: ''
        }, {
            date: '2022.10',
            content: '충청북도 SW 아이디어 발굴대회',
            result: '우수상'
        }, {
            date: '2022.05',
            content: '충북 정보 올림피아드 본선 진출',
            result: ''
        }, {
            date: '2021.10',
            content: '충청북도 SW 아이디어 발굴대회',
            result: '장려상'
        }
    ];

    const sortedExperience = [...experience].sort((a, b) => {
        let valA: string | number = a[sortKey];
        let valB: string | number = b[sortKey];

        if (sortKey === 'date') {
            const numA = parseInt(a.date.replace(/\D/g, '').padEnd(8, '0'));
            const numB = parseInt(b.date.replace(/\D/g, '').padEnd(8, '0'));
            valA = numA;
            valB = numB;
        }

        if (valA < valB) 
            return sortOrder === 'asc'
                ? -1
                : 1;
        if (valA > valB) 
            return sortOrder === 'asc'
                ? 1
                : -1;
        return 0;
    });

    const handleSort = (key : 'date' | 'content' | 'result') => {
        if (sortKey === key) {
            setSortOrder(
                sortOrder === 'asc'
                    ? 'desc'
                    : 'asc'
            );
        } else {
            setSortKey(key);
            setSortOrder('asc');
        }
    };

    const arrow = (key : string) => {
        if (sortKey !== key) 
            return '↕';
        return sortOrder === 'asc'
            ? '↑'
            : '↓';
    };

    return (
        <section id="experience" className="container py-5">
            <h2 className="text-center mb-5">{t('Experience')}</h2>
            <div className="table-responsive">
                <table className="table table-bordered text-center align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th
                                onClick={() => handleSort('date')}
                                style={{
                                    cursor: 'pointer'
                                }}>
                                날짜 {arrow('date')}
                            </th>
                            <th
                                onClick={() => handleSort('content')}
                                style={{
                                    cursor: 'pointer'
                                }}>
                                내용 {arrow('content')}
                            </th>
                            <th
                                onClick={() => handleSort('result')}
                                style={{
                                    cursor: 'pointer'
                                }}>
                                결과 {arrow('result')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            sortedExperience.map((item, index) => (
                                <tr key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                    <td>{item.date}</td>
                                    <td>{item.content}</td>
                                    <td>{item.result}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Experience;
