import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Redirector = ({ token, role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (token && role=="employe") {
      if (location.pathname !== '/studentspace/classrooms') {
        navigate('/studentspace/classrooms');
      }
    } else {
      if (location.pathname !== '/authentification') {
        navigate('/authentification');
      }
    }
  }, [token]);
  return null;
};

export default Redirector;
