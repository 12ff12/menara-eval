import React, { useEffect, useState } from 'react';
import AvailableTestCard from './avaiabletests';
import './tests.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const Testslist = () => {
    const [tests, settests] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const classroom_id = useParams("id");

    useEffect(() => {
        setIsLoading(true);
        axios.post('http://localhost:8000/api/availabletest', {
            matricule: localStorage.getItem('matricule'),
            classroom_id: classroom_id.id
        }, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(res => {
            settests(res.data.tests || []);
            setError('');
            console.log("tests",res.data);
        })
        .catch(err => {
            if (err.response) {
                if (err.response.status === 403) {
                    setError('Vous nêtes pas membre de cette salle de classe. ');
                } else {
                    setError(err.response.data.message || 'Une erreur est survenue.');
                }
            } else {
                setError('Erreur réseau ou serveur injoignable.');
            }
        })
        .finally(() => {
            setIsLoading(false);
        });
    }, [classroom_id.id]);

    return (
        <div className="avaiable-tests-list-container">
            <h1>Tests disponibles</h1>
            {isLoading ? (
                <p className="searching-message">Searching...</p>
            ) : error ? (
                <div className="error-message">{error}</div>
            ) : tests.length > 0 ? (
                tests.map((test, index) => (
                    <AvailableTestCard
                        key={test.id || index}
                        name={test.name}
                        formateur={test.formateur}
                        test_id={test.test_id}
                        classroom_id={test.room_id}
                        is_passed={test.is_passed}
                    />
                ))
            ) : (
                <p className="no-tests">Aucun test disponible.</p>
            )}
        </div>
    );
}

export default Testslist;
