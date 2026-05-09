import React from 'react';

const QuestionCard = ({ question, index, selectedAnswer, onSelectAnswer, showResult = false }) => {
  return (
    <div className="card" style={styles.card}>
      <h3 style={styles.questionText}>
        <strong>Câu {index + 1}:</strong> {question.content}
      </h3>
      
      <div style={styles.optionsContainer}>
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option.id;
          const isCorrect = showResult && option.id === question.correctAnswer;
          const isWrong = showResult && isSelected && option.id !== question.correctAnswer;
          
          let bgColor = 'var(--white)';
          let borderColor = 'var(--border)';
          let textColor = 'var(--text-main)';

          if (showResult) {
            if (isCorrect) {
              bgColor = 'var(--success-bg)';
              borderColor = 'var(--success)';
            } else if (isWrong) {
              bgColor = 'var(--danger-bg)';
              borderColor = 'var(--danger)';
              textColor = 'var(--danger)';
            }
          } else if (isSelected) {
            bgColor = 'var(--primary)';
            borderColor = 'var(--primary)';
            textColor = 'var(--white)';
          }

          return (
            <button
              key={option.id}
              onClick={() => !showResult && onSelectAnswer(question.id, option.id)}
              style={{
                ...styles.optionBtn,
                backgroundColor: bgColor,
                borderColor: borderColor,
                color: textColor,
                cursor: showResult ? 'default' : 'pointer'
              }}
            >
              <span style={{...styles.optionLabel, color: (isSelected && !showResult) ? 'var(--white)' : 'inherit'}}>{option.id}.</span> 
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div style={styles.explanation}>
          <strong>💡 Giải thích:</strong>
          <p style={{ marginTop: '0.5rem' }}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    marginBottom: '1.5rem',
  },
  questionText: {
    fontSize: '1.1rem',
    lineHeight: '1.5',
    marginBottom: '1rem',
    fontWeight: '500',
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  optionBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderRadius: '8px',
    textAlign: 'left',
    fontSize: '1rem',
    transition: 'all 0.2s ease',
  },
  optionLabel: {
    fontWeight: 'bold',
    marginRight: '0.5rem',
  },
  explanation: {
    marginTop: '1.5rem',
    padding: '1rem',
    backgroundColor: '#F0FDF4',
    borderRadius: '8px',
    borderLeft: '4px solid var(--success)',
    color: 'var(--text-main)',
    fontSize: '0.95rem',
    lineHeight: '1.5',
  }
};

export default QuestionCard;
