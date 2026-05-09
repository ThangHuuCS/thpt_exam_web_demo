import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { mockExams, mockQuestions } from '../data/mockData';
import QuestionCard from '../components/QuestionCard';

const Result = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const exam = mockExams.find(e => e.id === id);
  const questions = mockQuestions[id] || [];
  const answers = location.state?.answers || {};

  if (!exam) {
    navigate('/');
    return null;
  }

  // Tính điểm
  let correctCount = 0;
  questions.forEach(q => {
    if (answers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  });
  
  const score = ((correctCount / questions.length) * 10).toFixed(2);

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div className="card" style={styles.summaryCard}>
        <h1 style={{ marginBottom: '1rem' }}>Kết quả thi: {exam.title}</h1>
        <div style={styles.scoreBoard}>
          <div style={styles.scoreItem}>
            <div style={styles.scoreLabel}>Điểm số</div>
            <div style={{...styles.scoreValue, color: 'var(--primary)'}}>{score}/10</div>
          </div>
          <div style={styles.scoreItem}>
            <div style={styles.scoreLabel}>Số câu đúng</div>
            <div style={{...styles.scoreValue, color: 'var(--success)'}}>{correctCount}/{questions.length}</div>
          </div>
          <div style={styles.scoreItem}>
            <div style={styles.scoreLabel}>Số câu sai/bỏ qua</div>
            <div style={{...styles.scoreValue, color: 'var(--danger)'}}>{questions.length - correctCount}/{questions.length}</div>
          </div>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/')} style={{ marginTop: '1.5rem' }}>
          Quay lại trang chủ
        </button>
      </div>

      <h2 style={{ marginBottom: '1.5rem', marginTop: '2rem' }}>Chi tiết bài làm</h2>
      <div>
        {questions.map((q, index) => (
          <QuestionCard 
            key={q.id}
            question={q} 
            index={index}
            selectedAnswer={answers[q.id]}
            showResult={true}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  summaryCard: {
    textAlign: 'center',
    padding: '3rem 2rem',
  },
  scoreBoard: {
    display: 'flex',
    justifyContent: 'center',
    gap: '3rem',
    marginTop: '2rem',
    flexWrap: 'wrap',
  },
  scoreItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  scoreLabel: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  scoreValue: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
  }
};

export default Result;
