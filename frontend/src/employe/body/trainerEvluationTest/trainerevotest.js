import React from 'react';
import { useDispatch } from 'react-redux'; // Import useDispatch from react-redux
import './trainerevotestBody.css';
import './trainerevotestHeader.css';
import Multiplechoicequestion from './multiplechoicequestion';
import { setVisibility } from '../../../store/actions/trainertevaluationtest';
import { useSelector } from 'react-redux';  

const Trainerevotest = () => {
    const dispatch = useDispatch();

    const handleExitClick = () => {
        dispatch(setVisibility(false)); 
    };
    const handlejoinClick = () => {
        dispatch(setVisibility(false)); 
    };

    const visibility = useSelector(state => state.trainerEvaluation.visibility);

    return (
        <div className='trainer-test-container' style={{ display: visibility ? 'block' : 'none' }}>
            <div className='trainer-test-header'>
                <img 
                    src='/logo/exit.png' 
                    alt='icone de sortie' 
                    className='trainer-test-exit-icon' 
                    onClick={handleExitClick} 
                />
                <h1 className='trainer-test-title'>Évaluez votre formateur</h1>
            </div>
            <div className='trainer-test-body'>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Formateur :</h1>
                    <Multiplechoicequestion thequestion="Le contenu :" id="1" />
                    <Multiplechoicequestion thequestion="Les connaissances acquises :" id="2" />
                    <Multiplechoicequestion thequestion="Les compétences acquises :" id="3" />
                </div>
            </div>
            <div className='trainer-test-body'>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Facilitation et documentation :</h1>
                    <Multiplechoicequestion thequestion="Les explications du formateur :" id="4" />
                    <Multiplechoicequestion thequestion="Méthodes de formation :" id="5" />
                    <Multiplechoicequestion thequestion="Vocabulaire utilisé :" id="6" />
                    <Multiplechoicequestion thequestion="Relation avec le formateur :" id="7" />
                    <Multiplechoicequestion thequestion="Les documents utilisés :" id="8" />
                    <Multiplechoicequestion thequestion="Les documents fournis :" id="9" />
                </div>
            </div>
            <div className='trainer-test-body'>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Organisation pratique :</h1>
                    <Multiplechoicequestion thequestion="Les matériels :" id="10" />
                    <Multiplechoicequestion thequestion="Les dates prévues :" id="11" />
                    <Multiplechoicequestion thequestion="Horaires, rythme, durée :" id="12" />
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>À la fin de la formation, appliquerez-vous les connaissances acquises ?</h1>
                    <Multiplechoicequestion
                        choice1="Oui, immédiatement."
                        choice2="Oui, très bientôt."
                        choice3="Probablement, nous verrons."
                        choice4="Non, je ne suis pas prêt."
                        id="13"
                    />
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>What you liked during the training course?</h1>
                    <input type='text' className='trainer-test-textarea' placeholder='Entrez vos commentaires ici...'/>
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>What you liked during the training course?</h1>
                    <input type='text' className='trainer-test-textarea' placeholder='Entrez vos commentaires ici...'/>
                </div>
            </div>
            <button className='trainer-test-join-button'
            onClick={handlejoinClick}
            >join classroom</button>
        </div>
    );
}

export default Trainerevotest;
