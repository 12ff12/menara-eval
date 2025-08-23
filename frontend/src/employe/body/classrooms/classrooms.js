import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import DetailContainer from './detailContainerEnter';
import './classrooms.css';
import SearchBar from './SearchBar';
import DetailContainerJoin from './detailContainerJoin';
import Trainerevotest from './../trainerEvluationTest/trainerevotest';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';

const Classrooms = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const [classrooms, setClassrooms] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isnew, setisnew] = useState(false);
    const [searching, setsearching] = useState(false);
    const joined = useSelector(state => state.trainerEvaluation.joined);

    const handlesearch = (searching) => {
        setsearching(searching);
    }

    const searchroom = useSelector(state => state.trainerEvaluation.data);

    useEffect(() => {
        if (typeof searchroom === 'object' && Object.keys(searchroom).length > 0) {
            setisnew(true);
        } else {
            setisnew(false);
        }
    }, [searchroom]);

    useEffect(() => {
        // Clear search room when path changes
        dispatch({ type: 'TRAINER_EVALUATION_RESET' });
    }, [location.pathname]);

    useEffect(() => {
        axios.post('http://localhost:8000/api/yourclassrooms', {
            matricule: localStorage.getItem('matricule'),
        }, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(res => {
            setClassrooms(res.data.classrooms);
            setIsLoading(false);
        }).catch(err => {
            console.error(err);
            setIsLoading(false);
        });
    }, [joined]);
 // crud css or bootstarp template data base full searchj donner reel elequent rolations

    return (
        <div className='classrooms-container'>
            <SearchBar handlesearch={handlesearch}/>
            {
                searching && (
                    <p className="searching-message">Searching...</p>
                ) 
            }
            <div className='classrooms-list-container' id={isnew ? undefined : 'joinclass'}>
                <Trainerevotest
                id={searchroom.id}
                creator_matricule={searchroom.creator_matricule}
                
                />
                <h1 style={{
                    marginRight: "auto",
                    marginLeft: "30px",
                    fontFamily: "Judson",
                    fontWeight: "bolder",
                    color: "#6D6C6B",
                    fontSize: "36px",
                }}>
                    Classes à rejoindre
                </h1>

                {isnew ? (
                    <DetailContainerJoin
                        id={searchroom.id}
                        name={searchroom.name}
                        trainer={searchroom.trainer}
                    />
                ) : (
                    <p className="searching-message">Aucune salle trouvée.</p>
                )}
            </div>

            <div className='classrooms-list-container'>
                <h1 style={{
                    marginRight: "auto",
                    marginLeft: "30px",
                    fontFamily: "Judson",
                    fontWeight: "bolder",
                    color: "#6D6C6B",
                    fontSize: "36px"
                }}>
                    Vos salles de classe :
                </h1>

                {isLoading ? (
                    <p className="searching-message">Chargement des salles de classe…</p>
                ) : classrooms.length === 0 ? (
                    <p className="searching-message">Vous n'êtes inscrit à aucune salle de classe.</p>
                ) : (
                    classrooms.map((classroom) => (
                        <DetailContainer
                            key={classroom.id}
                            id={classroom.id}
                            name={classroom.name}
                            trainer={classroom.trainer}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default Classrooms;
