import React from 'react';
import './detailContainerEnter.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loadRoom } from '../../../store/actions/trainertevaluationtest';
const DetailContainerEnter = ({id,name,trainer}) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleEnterButtonClick = () => {
        navigate(`/studentspace/classrooms/class/${id}`);
    };
    const handleQuitButtonClick = () => {
        const sure = window.confirm(`Are you sure you want to quit classroom id ${id}?`);
  
        if (!sure) {
          return;
        }
        axios.delete(`http://localhost:8000/api/quitclassroom/${id}`,{
            headers:{
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(res => {
            dispatch(loadRoom());
        }).catch(err => {
            console.error(err);
        })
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

            <div style={{width:"500px",display:"flex",marginLeft:"auto",flexDirection:"row",gap:"0px"}}>
            <button className='class-enter-button'  onClick={handleEnterButtonClick}>entrer</button>
            <button className='class-quit-button'  onClick={handleQuitButtonClick}>quitter</button>
            </div>
            
        </div>
    );
}

export default DetailContainerEnter;
