import React from 'react';
import './detailContainerEnter.css';
import { useNavigate } from 'react-router-dom';
const DetailContainerEnter = ({id,name,trainer}) => {
    const navigate = useNavigate();
    const handleEnterButtonClick = () => {
        navigate(`/studentspace/classrooms/class/${id}`);
    };

    return (
        <div className='classroom-detail-container'>
            <div className='classroom-info-container'>
                <h1>id de la salle :</h1>
                <h1 className='classroom-value'>{id}</h1>
            </div>
            <hr className='classroom-line'/>
            <div className='classroom-info-container'>
                <h1>formateur :</h1>
                <h1 className='classroom-value'>{trainer}</h1>
            </div>
            <hr className='classroom-line'/>
            <div className='classroom-info-container'>
                <h1>formation :</h1>
                <h1 className='classroom-value'>{name}</h1>
            </div>
            <div className='enter-button'>
            <button className='classroom-button' style={{margin:"0",width:"100%"}} onClick={handleEnterButtonClick}>enter</button>
            </div>
        </div>
    );
}

export default DetailContainerEnter;
