import React from 'react';

const Multiplechoicequestion = ({ thequestion, id, choice1 = "très satisfaisant", choice2 = "satisfaisant", choice3 = "peu satisfaisant", choice4 = "pas du tout satisfaisant" }) => {
    const handleChoiceClick = (radioId) => {
        document.getElementById(radioId).checked = true;
    };

    return (
        <div className='trainer-test-question-container'>
            <p className='trainer-test-question' style={{ display: thequestion ? 'block' : 'none' }}>{thequestion}</p>
            <div className='trainer-test-allchoices-container'>
                <div className="trainer-test-choice-container" onClick={() => handleChoiceClick(`trainer-test-radio-1-${id}`)}>
                    <div className="trainer-checkbox-wrapper">
                        <input type="radio" id={`trainer-test-radio-1-${id}`} name={`trainer-test-${id}`} />
                        <label htmlFor={`trainer-test-radio-1-${id}`} style={{ '--size': '30px' }}>
                            <svg viewBox="0,0,50,50">
                                <path d="M5 30 L 20 45 L 45 5"></path>
                            </svg>
                        </label>
                    </div>
                    <p className='trainer-test-choice'>
                        {choice1}
                    </p>
                </div>
                <div className="trainer-test-choice-container" onClick={() => handleChoiceClick(`trainer-test-radio-2-${id}`)}>
                    <div className="trainer-checkbox-wrapper">
                        <input type="radio" id={`trainer-test-radio-2-${id}`} name={`trainer-test-${id}`} />
                        <label htmlFor={`trainer-test-radio-2-${id}`} style={{ '--size': '30px' }}>
                            <svg viewBox="0,0,50,50">
                                <path d="M5 30 L 20 45 L 45 5"></path>
                            </svg>
                        </label>
                    </div>
                    <p className='trainer-test-choice'>
                        {choice2}
                    </p>
                </div>
                <div className="trainer-test-choice-container" onClick={() => handleChoiceClick(`trainer-test-radio-3-${id}`)}>
                    <div className="trainer-checkbox-wrapper">
                        <input type="radio" id={`trainer-test-radio-3-${id}`} name={`trainer-test-${id}`} />
                        <label htmlFor={`trainer-test-radio-3-${id}`} style={{ '--size': '30px' }}>
                            <svg viewBox="0,0,50,50">
                                <path d="M5 30 L 20 45 L 45 5"></path>
                            </svg>
                        </label>
                    </div>
                    <p className='trainer-test-choice'>
                        {choice3}
                    </p>
                </div>
                <div className="trainer-test-choice-container" onClick={() => handleChoiceClick(`trainer-test-radio-4-${id}`)}>
                    <div className="trainer-checkbox-wrapper">
                        <input type="radio" id={`trainer-test-radio-4-${id}`} name={`trainer-test-${id}`} />
                        <label htmlFor={`trainer-test-radio-4-${id}`} style={{ '--size': '30px' }}>
                            <svg viewBox="0,0,50,50">
                                <path d="M5 30 L 20 45 L 45 5"></path>
                            </svg>
                        </label>
                    </div>
                    <p className='trainer-test-choice'>
                        {choice4}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Multiplechoicequestion;
