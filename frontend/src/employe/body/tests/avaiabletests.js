import React from 'react';
import './avaiabletests.css';
import { useNavigate } from 'react-router-dom';
const AvailableTestCard = ({ formateur, name, test_id, classroom_id, is_passed }) => {
    const navigate = useNavigate();
    
    const toTest = () => {
        navigate(`/test/${classroom_id}/${test_id}`);
    };
    
    return (
        <div className='available-test-detail-container'>
            <div className='available-test-info-container'>
                <h1>id du test :</h1>
                <h1 className='available-test-value'>{test_id}</h1>
            </div>
            <hr className='available-test-line'/>
            <div className='available-test-info-container'>
                <h1>Formateur :</h1>
                <h1 className='available-test-value'>{formateur}</h1>
            </div>
            <hr className='available-test-line'/>
            <div className='available-test-info-container'>
                <h1>Nom du test :</h1>
                <h1 className='available-test-value'>{name}</h1>
            </div>
            <div className='available-test-enter-button'>
          { !is_passed ?
            <button className='available-test-button' 
            onClick={toTest}
            >passer le test</button>
            :
            <button className='unavaiable-test-button'
            disabled
            >déjà passé</button>
        } 
            </div>
        </div>
    );
}

export default AvailableTestCard;
