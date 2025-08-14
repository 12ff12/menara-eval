// ResultsScreen.js
import React from 'react';
import { styles } from './styles';

export const ResultsScreen = ({ note, onClose }) => {
  // Get colors from styles
  const colors = styles.colors || {
    primary: '#a49672',
    light: '#ffffff',
    lightGray: '#f8f8f8',
    darkText: '#2e2e2e'
  };

  return (
    <div style={{
      ...styles.resultsContainer,
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        textAlign: 'center',
        width: '100%',
        maxWidth: '800px',
        padding: '2rem'
      }}>
        <h2 style={{
          fontSize: '2rem',
          marginBottom: '3rem',
          color: colors.primary
        }}>Test Completed</h2>
        
        {/* Note Display */}
        <div style={{
          background: colors.lightGray,
          borderRadius: '16px',
          padding: '4rem 2rem',
          marginBottom: '3rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            fontSize: '1.5rem',
            color: colors.darkText,
            marginBottom: '1rem'
          }}>Your Final Score</div>
          <div style={{
            fontSize: '5rem',
            fontWeight: 'bold',
            color: colors.primary,
            lineHeight: '1'
          }}>{note}/20</div>
        </div>
        
        {/* Close Button */}
        <button 
          style={{
            padding: '1rem 3rem',
            background: colors.primary,
            color: colors.light,
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.2rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            ':hover': {
              opacity: 0.9,
              transform: 'translateY(-2px)'
            }
          }}
          onClick={onClose}
        >
          Return to Tests
        </button>
      </div>
    </div>
  );
};