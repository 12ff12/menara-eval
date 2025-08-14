import React, { useState, useEffect } from 'react';
import { styles } from './styles';
import { MultipleChoiceQuestion } from './MultipleChoiceQuestion';
import { TrueFalseQuestion } from './TrueFalseQuestion';
import { ResultsScreen } from './ResultsScreen';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function TestPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [testname, setTestName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { test_id, classroom_id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      const matricule = localStorage.getItem('matricule');
      const token = localStorage.getItem('token');
      if (!matricule || !test_id || !classroom_id || !token) {
        setError('Missing user or test information.');
        setIsLoading(false);
        return;
      }
      try {
        const response = await axios.post(
          'http://localhost:8000/api/gettest',
          {
            matricule,
            test_id,
            classroom_id,
          },
          {
            headers: {
              'Accept': 'application/json',
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            timeout: 10000,
          }
        );
        const qcm = Array.isArray(response.data.qcm) ? response.data.qcm : [];
        const tf = Array.isArray(response.data.trueorfalse)
          ? response.data.trueorfalse
          : response.data.trueorfalse
          ? [response.data.trueorfalse]
          : [];

        const normalizedQCM = qcm.map(q => ({ ...q, type: 'qcm' }));
        const normalizedTF = tf.map(q => ({ ...q, type: 'trueorfalse' }));
        setQuestions([...normalizedQCM, ...normalizedTF]);
        setTestName(response.data.test_name || 'Test');
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        if (error.response) {
          setError(error.response.data?.message || `Server error: ${error.response.status}`);
        } else if (error.request) {
          setError('No response from server. Please check your connection.');
        } else {
          setError('Error fetching test questions.');
        }
      }
    };
    fetchQuestions();
  }, [test_id, classroom_id]);

  const getQuestionKey = (question) => `${question.type}-${question.id}`;

  const handleAnswer = (answer) => {
    const question = questions[currentQuestionIndex];
    const key = getQuestionKey(question);
    setAnswers(prev => ({ ...prev, [key]: answer }));
  };

  const submitAnswers = async () => {
    const matricule = localStorage.getItem('matricule');
    const token = localStorage.getItem('token');

    const answersArr = questions.map((q) => {
      const key = getQuestionKey(q);
      const userAnswer = answers[key];
      if (q.type === 'trueorfalse') {
        return { id: q.id, c: Boolean(userAnswer), type: 'trueorfalse' };
      } else {
        let answerKey = null;
        if (userAnswer === q.choice_1) answerKey = 1;
        else if (userAnswer === q.choice_2) answerKey = 2;
        else if (userAnswer === q.choice_3) answerKey = 3;
        return { id: q.id, answer: answerKey, type: 'qcm' };
      }
    }).filter(ans => ans.answer !== undefined || ans.c !== undefined);

    try {
      await axios.post(
        'http://localhost:8000/api/submit-answers',
        {
          test_id,
          classroom_id,
          matricule,
          answers: answersArr,
        },
        {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          }
        }
      ).then(
        res=>
          setNote(res.data.note)
      );
      console.log('Answers submitted successfully');
    } catch (error) {
      setError(error.response?.data?.message || `Error submitting answers: ${error.message}`);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      submitAnswers();
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const cancelTest = () => {
    const confirmed = window.confirm("Are you sure you want to cancel the test? Your progress will be lost.");
    if (confirmed) {
      setCurrentQuestionIndex(0);
      setAnswers({});
      setShowResults(false);
      navigate(`/studentspace/classrooms/class/${classroom_id}`);
    }
  };

  const renderCurrentQuestion = () => {
    if (!questions.length) return null;
    const question = questions[currentQuestionIndex];
    const key = getQuestionKey(question);
    const currentAnswer = answers[key];

    if (question.type === 'qcm') {
      const options = [question.choice_1, question.choice_2, question.choice_3].filter(Boolean);
      return (
        <MultipleChoiceQuestion
          question={question.question_text}
          options={options}
          onChange={handleAnswer}
          currentAnswer={currentAnswer}
        />
      );
    } else if (question.type === 'trueorfalse') {
      return (
        <TrueFalseQuestion
          question={question.question_text}
          onChange={handleAnswer}
          currentAnswer={currentAnswer}
        />
      );
    }

    return <div>No valid question type detected.</div>;
  };

  if (error) {
    return <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswerKey = currentQuestion ? getQuestionKey(currentQuestion) : null;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const isCurrentQuestionAnswered = currentAnswerKey && answers[currentAnswerKey] !== undefined;

  const handleCloseResults = () => {
    setShowResults(false);
    navigate(`/studentspace/classrooms/class/${classroom_id}`);
  };

  return (
    <div style={styles.container}>
      {isLoading ? (
        <div style={styles.loadingContainer}>
          <p>Loading questions...</p>
        </div>
      ) : showResults ? (
        <ResultsScreen 
          note={note} 
          onClose={handleCloseResults}
        />
      ) : (
        <div style={styles.contentWrapper}>
          <div style={styles.header}>
            <h1 style={styles.title}>{testname}</h1>
            <div style={styles.navInfo}>
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <button 
                style={styles.nextButton(false)}
                onClick={cancelTest}
              >
                Cancel Test
              </button>
            </div>
          </div>
          {renderCurrentQuestion()}
          <div style={styles.navigationContainer}>
            <button 
              onClick={prevQuestion}
              disabled={currentQuestionIndex === 0}
              style={styles.prevButton(currentQuestionIndex === 0)}
            >
              Previous
            </button>

            <button 
              onClick={nextQuestion}
              disabled={!isCurrentQuestionAnswered}
              style={styles.nextButton(!isCurrentQuestionAnswered)}
            >
              {isLastQuestion ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
