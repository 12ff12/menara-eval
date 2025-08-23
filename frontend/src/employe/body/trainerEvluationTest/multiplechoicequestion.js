import React, { useState } from 'react';
//so basically when u click on the container of the choice it will check the correct input 
// by comparing the points value of the question with the current element point
const Multiplechoicequestion = ({
  id,
  thequestion,
  categorie,
  choice1 = "très satisfaisant",
  choice2 = "satisfaisant",
  choice3 = "peu satisfaisant",
  choice4 = "pas du tout satisfaisant",
  onAnswer
}) => {
  const [selected, setSelected] = useState(null);

  const handleChange = (points) => {
    setSelected(points);
    onAnswer({ id, categorie, points });
  };

  const choices = [
    { label: choice1, points: 3 },
    { label: choice2, points: 2 },
    { label: choice3, points: 1 },
    { label: choice4, points: 0 },
  ];

  return (
    <div className='trainer-test-question-container'>
      {thequestion && <p className='trainer-test-question'>{thequestion}</p>}
      <div className='trainer-test-allchoices-container'>
        {choices.map((choice, index) => (
          <div 
            key={index} 
            className="trainer-test-choice-container" 
            onClick={() => handleChange(choice.points)} // entire div is clickable
            style={{ cursor: 'pointer' }}
          >
            <div className="trainer-checkbox-wrapper">
              <input
                type="radio"
                id={`trainer-test-radio-${index + 1}-${id}`}
                name={`trainer-test-${id}`}
                checked={selected === choice.points}
                onChange={() => handleChange(choice.points)}
              />
              <label htmlFor={`trainer-test-radio-${index + 1}-${id}`} style={{ '--size': '30px' }}>
                <svg viewBox="0 0 50 50">
                  <path d="M5 30 L 20 45 L 45 5"></path>
                </svg>
              </label>
            </div>
            <p className='trainer-test-choice'>{choice.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Multiplechoicequestion;

