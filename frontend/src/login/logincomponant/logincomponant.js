import React, { useState ,  useEffect } from 'react';
import "./logincomponant.css"

const LoginComponant = ({ 
  inputheader, 
  placeholder, 
  verifymatricule,
  verifyCode,
  error,
  matriculeHandler,
  codeHandler,
}) => {
   const [inputValue, setInputValue] = useState('');

   // Clear input when header changes from matricule
   useEffect(() => {
     if (inputheader !== "matricule") {
       setInputValue('');
     }
   }, [inputheader]);

   const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    if (inputheader === "matricule") {
      matriculeHandler(e);
    } else {
      codeHandler(e);
    }
  };

    return (
        <div className='auth-matricule-container'>
            <h1 className='auth-matricule-title'>
                welcome to menara evaluation
            </h1>
            <h3 className='auth-input-header'>{inputheader}</h3>
            {error && (
              <div className='auth-error-container' style={{ color: 'red', padding: '8px', marginTop: '8px', borderRadius: '4px', backgroundColor: '#ffebee' }}>
                <p className='auth-error-message' style={{ margin: 0, fontSize: '14px' }}>{error}</p>
              </div>
            )}
            <input 
                type="text" 
                className='auth-input'
                onChange={handleInputChange}
                placeholder={placeholder} 
                value={inputValue}
            />
            <button
                className='auth-button'
                disabled={!inputValue.trim()}
                onClick={(e) => {
              e.preventDefault();
              if (inputheader === "matricule") {
                verifymatricule();
              } else {
                verifyCode();
              }
            }}
               
            >
                {inputheader === "matricule" ? "Send Verification Code" : "Verify Code"}
            </button>
        </div>
    );
};

export default LoginComponant;
