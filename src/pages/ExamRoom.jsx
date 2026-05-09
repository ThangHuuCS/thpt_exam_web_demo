import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockExams, mockQuestions } from '../data/mockData';
import Timer from '../components/Timer';
import QuestionCard from '../components/QuestionCard';
import AnswerPalette from '../components/AnswerPalette';

const ExamRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const exam = mockExams.find(e => e.id === id);
  const questions = mockQuestions[id] || [];
  
  const [answers, setAnswers] = useState({});
  const questionRefs = useRef([]);

  useEffect(() => {
    if (!exam) navigate('/');
  }, [exam, navigate]);

  if (!exam) return null;

  const handleSelectAnswer = (questionId, optionId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleTimeUp = () => {
    handleSubmit();
  };

  const handleSubmit = () => {
    if (window.confirm("Bạn có chắc chắn muốn nộp bài?")) {
      navigate(`/result/${id}`, { state: { answers } });
    }
  };

  const scrollToQuestion = (index) => {
    questionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div style={styles.examLayout}>
      <div style={styles.header}>
        <div className="container" style={styles.headerContainer}>
          <h2 style={styles.examTitle}>{exam.title}</h2>
          <div style={styles.headerRight}>
            <Timer initialMinutes={exam.duration} onTimeUp={handleTimeUp} />
            <button className="btn btn-primary" onClick={handleSubmit}>Nộp bài</button>
          </div>
        </div>
      </div>

      <div className="container" style={styles.mainContent}>
        <div style={styles.questionsArea}>
          {questions.map((q, index) => (
            <div key={q.id} ref={el => questionRefs.current[index] = el}>
              <QuestionCard 
                question={q} 
                index={index}
                selectedAnswer={answers[q.id]}
                onSelectAnswer={handleSelectAnswer}
              />
            </div>
          ))}
        </div>
        
        <div style={styles.sidebar}>
          <AnswerPalette 
            questions={questions} 
            answers={answers} 
            onNavigate={scrollToQuestion}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  examLayout: {
    backgroundColor: 'var(--bg-color)',
    minHeight: '100vh',
  },
  header: {
    backgroundColor: 'var(--white)',
    borderBottom: '1px solid var(--border)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  headerContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  examTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
  },
  headerRight: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  mainContent: {
    display: 'flex',
    gap: '2rem',
    paddingTop: '2rem',
    paddingBottom: '2rem',
    alignItems: 'flex-start',
  },
  questionsArea: {
    flex: '1',
  },
  sidebar: {
    width: '300px',
    flexShrink: 0,
  }
};

export default ExamRoom;
