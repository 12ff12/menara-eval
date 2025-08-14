// styles.js
export const colors = {
    primary: '#a49672', // Tan/gold accent color
    dark: '#171717',    // Near black
    neutral: '#a39c99', // Gray accent
    light: '#ffffff',   // White background
    lightGray: '#f8f8f8', // Light gray for sections
    mediumGray: '#e5e5e5', // Medium gray for borders
    darkText: '#2e2e2e', // Dark text color
  };
  
  export const styles = {
    container: {
      minHeight: '100vh', 
      backgroundColor: colors.light,
      padding: '2rem 1rem',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    contentWrapper: { 
      width: '100%', 
      maxWidth: '650px', 
      margin: '0 auto' 
    },
    header: {
      marginBottom: '2rem', 
      position: 'relative'
    },
    title: { 
      fontSize: '2rem', 
      fontWeight: 'bold', 
      textAlign: 'center', 
      color: colors.primary, 
      marginBottom: '1rem' 
    },
    navInfo: { 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      color: colors.neutral,
      marginBottom: '0.5rem'
    },
    progressBarContainer: { 
      width: '100%', 
      backgroundColor: colors.mediumGray, 
      borderRadius: '9999px', 
      height: '0.5rem' 
    },
    progressBar: (progress) => ({ 
      backgroundColor: colors.primary, 
      height: '0.5rem', 
      borderRadius: '9999px',
      width: `${progress}%`,
      transition: 'width 0.3s ease'
    }),
    cancelButton: { 
      position: 'absolute',
      top: '0',
      right: '0',
      padding: '0.5rem',
      backgroundColor: 'transparent',
      color: colors.neutral,
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem',
      display: 'flex',
      alignItems: 'center'
    },
    navigationContainer: { 
      display: 'flex', 
      justifyContent: 'space-between', 
      marginTop: '1.5rem' 
    },
    prevButton: (disabled) => ({ 
      padding: '0.75rem 1.5rem', 
      borderRadius: '6px',
      backgroundColor: disabled ? colors.mediumGray : colors.neutral,
      color: disabled ? '#999' : colors.light,
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontWeight: '500',
      transition: 'all 0.2s ease'
    }),
    nextButton: (disabled) => ({ 
      padding: '0.75rem 1.5rem', 
      borderRadius: '6px',
      backgroundColor: !disabled ? colors.primary : colors.mediumGray,
      color: !disabled ? colors.light : '#999',
      border: 'none',
      cursor: !disabled ? 'pointer' : 'not-allowed',
      fontWeight: '500',
      transition: 'all 0.2s ease'
    }),
    questionCard: { 
      backgroundColor: colors.light, 
      borderRadius: '8px', 
      padding: '1.5rem', 
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', 
      marginBottom: '1rem',
      border: `1px solid ${colors.mediumGray}`
    },
    questionText: { 
      fontSize: '1.25rem', 
      fontWeight: 'bold', 
      color: colors.dark, 
      marginBottom: '1rem' 
    },
    mcqOptionsContainer: { 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '0.75rem' 
    },
    optionItem: (selected) => ({ 
      padding: '0.75rem', 
      border: `2px solid ${selected ? colors.primary : colors.neutral}`,
      borderRadius: '6px', 
      cursor: 'pointer', 
      transition: 'all 0.2s ease',
      backgroundColor: selected ? colors.lightGray : colors.light,
    }),
    tfOptionsContainer: { 
      display: 'flex', 
      gap: '1rem' 
    },
    tfOption: (selected) => ({ 
      flex: 1,
      padding: '1rem', 
      border: `2px solid ${selected ? colors.primary : colors.neutral}`,
      borderRadius: '6px', 
      textAlign: 'center', 
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: selected ? colors.lightGray : colors.light,
    }),
    optionLabel: { 
      display: 'flex', 
      alignItems: 'center', 
      cursor: 'pointer' 
    },
    tfOptionLabel: { 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      cursor: 'pointer' 
    },
    optionRadio: { 
      height: '1rem', 
      width: '1rem', 
      accentColor: colors.primary 
    },
    optionText: (selected) => ({ 
      marginLeft: '0.5rem', 
      color: selected ? colors.primary : colors.darkText 
    }),
    tfOptionText: (selected) => ({ 
      marginTop: '0.5rem', 
      fontWeight: '500', 
      color: selected ? colors.primary : colors.darkText 
    }),
    resultsContainer: { 
      backgroundColor: colors.light,
      borderRadius: '8px',
      padding: '2rem',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
      color: colors.darkText,
      height: '100%',
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      border: `1px solid ${colors.mediumGray}`
    },
    resultsTitle: { 
      fontSize: '2rem', 
      fontWeight: 'bold', 
      textAlign: 'center', 
      marginBottom: '1.5rem', 
      color: colors.primary 
    },
    scoreContainer: { 
      marginBottom: '2.5rem', 
      textAlign: 'center' 
    },
    scoreValue: { 
      fontSize: '3.5rem', 
      fontWeight: 'bold', 
      color: colors.primary, 
      marginBottom: '0.5rem' 
    },
    scorePercentage: { 
      fontSize: '1.5rem', 
      color: colors.neutral 
    },
    feedbackContainer: { 
      marginBottom: '2rem', 
      textAlign: 'center' 
    },
    feedback: (score) => {
      if (score >= 80) return { color: '#6b8e23', fontWeight: '500' }; // Olive green
      if (score >= 60) return { color: colors.primary, fontWeight: '500' };
      return { color: '#b25d4c', fontWeight: '500' }; // Muted red
    },
    reviewContainer: { 
      flex: 1, 
      overflow: 'auto' 
    },
    reviewTitle: { 
      fontSize: '1.25rem', 
      fontWeight: 'bold', 
      marginBottom: '1rem', 
      color: colors.primary 
    },
    reviewList: { 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '1rem' 
    },
    reviewItem: { 
      border: `1px solid ${colors.mediumGray}`,
      borderRadius: '6px',
      padding: '1rem',
      textAlign: 'left',
      backgroundColor: colors.lightGray
    },
    reviewQuestion: { 
      fontWeight: '500', 
      marginBottom: '0.5rem', 
      color: colors.darkText 
    },
    reviewAnswers: { 
      display: 'flex', 
      justifyContent: 'space-between', 
      fontSize: '0.875rem' 
    },
    userAnswer: (isCorrect) => ({ 
      color: isCorrect ? '#6b8e23' : '#b25d4c', 
      fontWeight: 'bold' 
    }),
    correctAnswer: { 
      color: '#6b8e23' 
    }
  };