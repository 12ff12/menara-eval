import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import store from './store/store';
import Body from './employe/body/body';
import Auth from './login/authentification';
import axios from 'axios';
import Thetest from './employe/body/tests/Thetests';
import Header from './employe/header/header';
import Redirector from './components/loginRedirector';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));
  console.log("token",token)
  return (
    <Provider store={store}>
      <div className="App" style={{ height: '100%' }}>
        <Routes>
          <Route path="/studentspace/*" element={<Body />} />
          <Route path="/account" element={<div> <Header/> account</div>} />
          <Route path="/test/:classroom_id/:test_id" element={<Thetest/>} />
          <Route path="/authentification" element={<Auth />} />
        </Routes>
        <Redirector token={token} role={role} />
      </div>
    </Provider>
  );
}

export default App;
