import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navigation.css';

const Navigation = () => {
    const location = useLocation();
    const getLinkClass = (path, baseClass) => {
        return location.pathname.startsWith(path) ? `${baseClass}-active` : baseClass;
    };

    return (
        <div>
            <nav className='classrooms-nav'>
                <Link to="/studentspace/classrooms" className='classrooms-link-container'>
                    <p className={getLinkClass("/studentspace/classrooms", 'classrooms-link')}>Salles de classe</p>
                </Link>
                <div className='between-links'>
                    <hr id='line' />
                </div>
                <Link to="/studentspace/results" className='results-link-container'>
                    <p className={getLinkClass("/studentspace/results", 'results-link')}>Résultats</p>
                </Link>
            </nav>
        </div>
    );
};

export default Navigation;