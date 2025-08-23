import React from 'react';
import './detailContainerEnter.css';
import { useDispatch } from 'react-redux';
import { setVisibility } from '../../../store/actions/trainertevaluationtest';
const DetailContainerJoin = ({id,name,trainer}) => {
  

    const dispatch = useDispatch();

    const handleJoinButtonClick = () => {
        dispatch(setVisibility(true)); 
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
            <button className='class-enter-button' style={{margin:"0",width:"100%"}} onClick={handleJoinButtonClick}>rejoindre</button>
            </div>
        </div>
    );
}

export default DetailContainerJoin;
