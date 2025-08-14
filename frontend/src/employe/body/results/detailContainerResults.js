import React from 'react';
import './detailContainerResult.css'
const DetailContainerResults = ({roomid,testid,note,formation}) => {
    return (
        <div className='classroom-detail-container'>
            <div className='classroom-info-container'>
                <h1>id de la salle :</h1>
                <h1 className='classroom-value'>{roomid}</h1>
            </div>
            <hr className='classroom-line'/>
            <div className='classroom-info-container'>
                <h1>id de le test :</h1>
                <h1 className='classroom-value'>{testid}</h1>
            </div>
            
            <hr className='classroom-line'/>
            <div className='classroom-info-container'>
                <h1>formation :</h1>
                <h1 className='classroom-value'> {formation} </h1>
            </div>
            <hr className='classroom-line'/>
            <div className='classroom-info-container'>
                <h1>note</h1>
                <h1 className='classroom-value'>{note}/20</h1>
            </div>
        </div>
    );
}

export default DetailContainerResults;
