import React from 'react';

const AnswerPalette = ({ questions, answers, onNavigate }) => {
  return (
    <div className="card" style={styles.palette}>
      <h3 style={styles.title}>Danh sách câu hỏi</h3>
      <div style={styles.grid}>
        {questions.map((q, index) => {
          const isAnswered = !!answers[q.id];
          return (
            <button
              key={q.id}
              style={{
                ...styles.btn,
                backgroundColor: isAnswered ? 'var(--primary)' : 'var(--white)',
                color: isAnswered ? 'var(--white)' : 'var(--text-main)',
                borderColor: isAnswered ? 'var(--primary)' : 'var(--border)'
              }}
              onClick={() => onNavigate(index)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  palette: {
    position: 'sticky',
    top: '80px',
  },
  title: {
    fontSize: '1rem',
    marginBottom: '1rem',
    fontWeight: '600',
    textAlign: 'center'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '0.5rem',
  },
  btn: {
    width: '100%',
    aspectRatio: '1/1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    border: '1px solid',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.2s',
  }
};

export default AnswerPalette;
