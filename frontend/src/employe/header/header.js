import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './header.css';
import axios from 'axios';

const Header = () => {
    
    const location = useLocation();

   
    const getLinkClass = (path, baseClass) => {
        if (path === '/studentspace') {
          return location.pathname === path ? `${baseClass}-active-link` : baseClass;
        }
        return location.pathname.startsWith(path) ? `${baseClass}-active-link` : baseClass;
      };
      
const logout = async () => {
    try {
        await axios.post('http://localhost:8000/api/logout', {
            matricule: localStorage.getItem('matricule')
        }, {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        localStorage.removeItem('token');
        localStorage.removeItem('matricule');
        localStorage.removeItem('role');
        window.location.reload();
    } catch (error) {
        console.error('Logout failed:', error);
        // Clear local storage even if logout fails to prevent stuck state
        localStorage.removeItem('token');
        localStorage.removeItem('matricule');
        localStorage.removeItem('role');
        window.location.reload();
    }
}
    return (
        <>
       
        <div className='header-employe'>
            <img src="/logo/logo.png" alt="Logo de l'entreprise" className='meneara-logo'/>
            <nav className='nav-employe'>

                <div className={getLinkClass('/studentspace', 'nav-studentspace')}> 
                    <Link to="/studentspace" className={getLinkClass('/studentspace', 'studentspace')}>Espace Étudiant</Link>
                    <img src='/logo/notification.png' alt='notification logo' className={getLinkClass('/studentspace', 'notification-icon')}/>
                    <div className='notif-container'> 1</div>
                </div>
                <Link to="/studentspace/account" className={getLinkClass('/studentspace/account', 'account')}>Compte</Link>
            </nav>
            <img src="/logo/logout.png" className='logout-employe' alt="Déconnexion"  onClick={logout}/>
        </div>
        </>
    );
}

// Export the Header component as the default export
export default Header;
