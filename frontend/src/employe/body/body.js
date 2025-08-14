import React from 'react';
import Navigation from './navigation/navigation';
import { Route, Routes } from 'react-router-dom';
import Classrooms from './classrooms/classrooms';
import Results from './results/results';
import Header from '../header/header';
import Testslist from './tests/testlist';


const Body = () => {
    return (
        <div>
            <Header/>
            <Navigation />
            <Routes>
                <Route path="classrooms" element={<Classrooms />} />
                <Route path="results" element={<Results />} />
                <Route path="classrooms/class/:id" element={<Testslist/>} />
                {/* Use relative path for nested routing */}
               
            </Routes>
        </div>
    );
}

export default Body;