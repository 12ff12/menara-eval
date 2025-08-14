// TrueFalseQuestion.js
import React from 'react';
import { styles } from './styles';

export const TrueFalseQuestion = ({ question, onChange, currentAnswer }) => {
  return (
    <div style={styles.questionCard}>
         {//question container
            }
      <h2 style={styles.questionText}>{question}</h2>
      <div style={styles.tfOptionsContainer}>
        {//question containerunecessary mapping really but a flex i guess
        }


        {[true, false].map((value, index) => (
          <div 
            key={index}
            style={styles.tfOption(currentAnswer === value)}
            onClick={() => onChange(value)}
          >
            <label style={styles.tfOptionLabel}>
              <input
                type="radio"
                style={styles.optionRadio}
                checked={currentAnswer === value}
                onChange={() => onChange(value)}
              />
              <span style={styles.tfOptionText(currentAnswer === value)}>{value ? 'True' : 'False'}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};