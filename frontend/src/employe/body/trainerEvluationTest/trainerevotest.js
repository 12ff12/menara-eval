import React from 'react';
import { useDispatch } from 'react-redux'; // Import useDispatch from react-redux
import './trainerevotestBody.css';
import './trainerevotestHeader.css';
import Multiplechoicequestion from './Multiplechoicequestion';
import { setVisibility } from '../../../store/actions/trainertevaluationtest';
import { useSelector } from 'react-redux';  
import { useState } from 'react';
import axios from 'axios';
import { resetSearchRoom } from '../../../store/actions/trainertevaluationtest';
import { loadRoom } from '../../../store/actions/trainertevaluationtest';
const Trainerevotest = () => {
    //stores the answers data
    const [answers,setanswers]=useState([])
    const [resetkey,setresetkey]=useState(0)
    //error if an answer wasnt filled
    const [error , seterror]=useState("")
    const dispatch = useDispatch();
    const handleExitClick = () => {
        dispatch(setVisibility(false)); 
    };
    const classroom= useSelector(state => state.trainerEvaluation.data);
    const handlejoinClick = () => {
         if(answers.length==15){

            axios.post(
              "http://127.0.0.1:8000/api/submit-formateurtest",
              {
                // request body data
                answers: answers,
                classroom_id: classroom.id
              },
              {
                headers: {
                  "Accept": "application/json",
                  "Authorization": `Bearer ${localStorage.getItem("token")}` 
                }
              }
            )
            .then(response => {
              setresetkey(prev=> prev+1)
              setanswers([])
              dispatch(resetSearchRoom());
              dispatch(setVisibility(false)); 
              dispatch(loadRoom());
            })
            .catch(error => {
              alert("Error:", error);
            });
          
         }
         else{
            seterror("fill all of the test")
         }
        
    };
    const handleanswers = (answer) => {
        setanswers(prev => {
          let filtered = prev.filter(a => a.id !== answer.id);
      
          // Only add the new answer if it has data and is not empty
          if (answer.data && answer.data.length > 0) {
            filtered = [...filtered, answer];
          }
          if(!answer.data && typeof answer.points==="number" ){
            filtered = [...filtered, answer];
          }
      
          return filtered;
        });
      };
      
      

    const visibility = useSelector(state => state.trainerEvaluation.visibility);

    return (
        <div  key={resetkey} className='trainer-test-container' style={{ display: visibility ? 'block' : 'none' }}>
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
                    <Multiplechoicequestion thequestion="Le contenu :" id="1"  onAnswer={handleanswers} categorie="Formateur"/>
                    <Multiplechoicequestion thequestion="Les connaissances acquises :" id="2"  onAnswer={handleanswers} categorie="Formateur"/>
                    <Multiplechoicequestion thequestion="Les compétences acquises :" id="3"  onAnswer={handleanswers} categorie="Formateur"/>
                </div>
            </div>
            <div className='trainer-test-body'>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Facilitation et documentation :</h1>
                    <Multiplechoicequestion thequestion="Les explications du formateur :" id="4"  onAnswer={handleanswers} categorie="Facilitation et documentation"/>
                    <Multiplechoicequestion thequestion="Méthodes de formation :" id="5"  onAnswer={handleanswers} categorie="Facilitation et documentation"/>
                    <Multiplechoicequestion thequestion="Vocabulaire utilisé :" id="6"  onAnswer={handleanswers} categorie="Facilitation et documentation"/>
                    <Multiplechoicequestion thequestion="Relation avec le formateur :" id="7"  onAnswer={handleanswers} categorie="Facilitation et documentation"/>
                    <Multiplechoicequestion thequestion="Les documents utilisés :" id="8" onAnswer={handleanswers} categorie="Facilitation et documentation" />
                    <Multiplechoicequestion thequestion="Les documents fournis :" id="9" onAnswer={handleanswers} categorie="Facilitation et documentation" />
                </div>
            </div>
            <div className='trainer-test-body'>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Organisation pratique :</h1>
                    <Multiplechoicequestion thequestion="Les matériels :" id="10" onAnswer={handleanswers} categorie="Organisation pratique" />
                    <Multiplechoicequestion thequestion="Les dates prévues :" id="11"  onAnswer={handleanswers} categorie="Organisation pratique"/>
                    <Multiplechoicequestion thequestion="Horaires, rythme, durée :" id="12"  onAnswer={handleanswers} categorie="Organisation pratique"/>
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>À la fin de la formation, appliquerez-vous les connaissances acquises ?</h1>
                    <Multiplechoicequestion
                        choice1="Oui, immédiatement."
                        choice2="Oui, très bientôt."
                        choice3="Probablement, nous verrons."
                        choice4="Non, je ne suis pas prêt."
                        id="13"
                        onAnswer={handleanswers} 
                        categorie="À la fin de la formation, appliquerez-vous les connaissances acquises ?"
                        
                    />
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Ce que vous avez apprécié pendant la formation ?</h1>
                    <input type='text' 
                    className='trainer-test-textarea' 
                    placeholder='Entrez vos commentaires ici...'
                    onChange={(e)=>handleanswers({id:14,categorie:"Ce que vous avez apprécié pendant la formation ?",data: e.target.value })}
                    />
                </div>
                <div className='trainer-test-categorie-container'>
                    <h1 className='trainer-test-categorie-title'>Qu’est-ce que vous n’avez pas aimé ?</h1>
                    <input type='text' className='trainer-test-textarea' placeholder='Entrez vos commentaires ici...'
                      onChange={(e)=>handleanswers({id:15,categorie:"Qu’est-ce que vous n’avez pas aimé ?",data: e.target.value })}
                    />
                </div>
            </div>
            <div style={{color:"red", display: error?"block":"none",
                marginLeft:"44%",fontWeight:"bold",fontSize:"large",
                marginBottom:"-50px",marginTop:"10px"
             }}>{error}</div>
            <button className='trainer-test-join-button'
            onClick={handlejoinClick}
          
            >join classroom</button>
        </div>
    );
}

export default Trainerevotest;
