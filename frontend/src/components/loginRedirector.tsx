import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

interface RedirectorProps {
  token: string | null;
  role: string | null;
}

const Redirector = ({ token, role }: RedirectorProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (token && role === "employe") {
      if (location.pathname !== '/studentspace/classrooms') {
        navigate('/studentspace/classrooms');
      }
    } else {
      if (location.pathname !== '/authentification') {
        navigate('/authentification');
      }
    }
  }, [token, role]);

  return null;
};

export default Redirector;

