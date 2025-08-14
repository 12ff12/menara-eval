
import React from 'react';
import { styles } from './styles';

export const MultipleChoiceQuestion = ({ question, options, onChange, currentAnswer }) => {
  return (
    <div style={styles.questionCard}>
            {//question container
            }
      <h2 style={styles.questionText}>{question}</h2>
      <div style={styles.mcqOptionsContainer}>
         {//mapping on th qcm
            }
        {options.map((option, index) => (
          <div 
            key={index} 
            style={styles.optionItem(currentAnswer === option)}
            onClick={() => onChange(option)}
          >
            <label style={styles.optionLabel}>
              <input
                type="radio"
                style={styles.optionRadio}
                checked={currentAnswer === option}
                onChange={() => onChange(option)}
              />
              <span style={styles.optionText(currentAnswer === option)}>{option}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};