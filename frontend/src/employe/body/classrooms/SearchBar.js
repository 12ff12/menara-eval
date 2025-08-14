import React, { useState } from "react";
import "./SearchBar.css";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { newroom } from "../../../store/actions/trainertevaluationtest";

const SearchBar = ({handlesearch}) => {
  const dispatch = useDispatch();
  const [roomid, setroomid] = useState('');
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const findroom = () => {
    setIsSearching(true);
    handlesearch(true);
    
    axios.post('http://localhost:8000/api/findroom', {
      roomid: roomid,
      matricule: localStorage.getItem("matricule")
    }, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).then(res => {
      handlesearch(false);
      dispatch(newroom(res.data.classroom));
      setError('');
      setIsSearching(false);
    }).catch(err => {
      setIsSearching(false);
      handlesearch(false);
      if (err.response) {
        const status = err.response.status;
        const message = err.response.data.message || 'Something went wrong';

        if (status === 409) {
          setError('You are already a member of this classroom.');
        } else if (status === 404) {
          setError('Classroom not found.');
        } else {
          setError(message);
        }
      } else if (err.request) {
        setError('No response from server. Please try again.');
      } else {
        setError('Unexpected error occurred.');
      }
      localStorage.removeItem('searchroom');
      console.error(err);
    });
  };

  return (
    <div className="search-container">
      <input
        type="number"
        placeholder="écrire l'identifiant de la salle"
        className="search-input"
        onChange={(e) => setroomid(e.target.value)}
      />
      <button
        className="search-button"
        onClick={findroom}
      >
        trouver
      </button>
      {error && (
        <>
          <p className="error-message-search-bar">{error}</p>
        </>
      )}
    </div>
  );
};

export default SearchBar;
