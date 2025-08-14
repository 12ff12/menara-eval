import React, { useState, useEffect } from 'react';
import "./authentification.css"
import LoginComponant from './logincomponant/logincomponant';
import axios from 'axios';


const Auth = () => {
  const [matricule,setmatricule] = useState('');
  const [code,setcode] = useState('');
  const [verifymatricule,setVerifymatricule] = useState('');
  const [error,setError] = useState(null);
  const [ismatricule, setismatricule] = useState(false);
  const [verificationMatricule, setVerificationMatricule] = useState('');

  // Handler for matricule input
  const handleMatriculeChange = (e) => {
    setmatricule(e.target.value);
    setVerificationMatricule(''); // Clear verification matricule when input changes
  };


  const verifyMatricule = () => {
    const trimmedMatricule = matricule.trim();
    if (!trimmedMatricule) {
      setError('Please enter a valid matricule');
      return;
    }

    console.log('Verifying matricule:', matricule);
    setError(null); // Clear any previous error before making API call
    setmatricule(''); // Clear the input immediately
    axios.post('http://localhost:8000/api/verify-matricule', { 
      matricule: trimmedMatricule
    }, {
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      console.log('Matricule verification response:', res.data);
      if (res.data.success) {
        setVerifymatricule(res.data.message);
        setError(null);
        setismatricule(true);
        setVerificationMatricule(trimmedMatricule); // Store the trimmed matricule for verification
      } else {
        setError(res.data.message);
      }
    })
    .catch(err => {
      console.error('Matricule verification error:', err);
      // For verify matricule, use the backend message for 404
      if (err.response?.status === 404) {
        setError(err.response?.data?.message || 'Employee not found');
      } else {
        setError(err.response?.data?.message || 'Request failed');
      }
    });
  };
  const verifyCode = () => {
    const trimmedCode = code.trim();
    if (!trimmedCode) {
      setError('Please enter a valid verification code');
      return;
    }

    setError(null); // Clear any previous error before making API call
    setcode(''); // Clear the input immediately
    axios.post('http://localhost:8000/api/verify-code', { 
      matricule: verificationMatricule,
      code: trimmedCode
    }, {
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      if (res.data.token) {
        const newToken = res.data.token;
        localStorage.setItem('token', newToken);
        localStorage.setItem('role', res.data.employee.role);
        localStorage.setItem('matricule', res.data.employee.matricule);
        window.location.reload();
        setError(res.data.message);
      } else {
        setError(res.data.message);
      }
    })
    .catch(err => {
      setError(err.response?.data?.message || 'Request failed');
    });
  };
 
  const codeHandler = (e) => {
    setcode(e.target.value);
  };
  

  return (
    <div className='auth-container'>
      <div className='auth-background'>
        <img src='/login/name-logo.svg' alt='img' className='auth-logo'/>
        <img src='/login/backgroundimg.webp' alt='img' className='auth-background-img'/>
      </div>
      <div className='auth-login'>
       
        {ismatricule ?
          <LoginComponant 
            inputheader={"the code has been sent to your email"} 
            placeholder={"please insert the code"} 
            verifymatricule={verifyCode}
            verifyCode={verifyCode}
            error={error}
            matriculeHandler={codeHandler}
            codeHandler={codeHandler}
          /> 
          :
          <LoginComponant 
            inputheader={"matricule"} 
            placeholder={"please insert your matricule"} 
            verifymatricule={verifyMatricule}
            verifyCode={verifyCode}
            error={error}
            matriculeHandler={handleMatriculeChange}
            codeHandler={codeHandler} 
          />
        }
      </div>
    </div>
  );
};

export default Auth;