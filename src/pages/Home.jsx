import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockExams } from '../data/mockData';
import { FileText, Clock } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Chào mừng bạn đến với THPT Exam Prep!</h1>
        <p style={styles.subtitle}>Nền tảng ôn thi trực tuyến bám sát đề thi thật của Bộ Giáo Dục.</p>
      </div>

      <h2 style={styles.sectionTitle}>Đề thi mới nhất</h2>
      
      <div style={styles.grid}>
        {mockExams.map(exam => (
          <div key={exam.id} className="card" style={styles.examCard}>
            <div style={styles.tagContainer}>
              <span style={styles.subjectTag}>{exam.subject}</span>
              {exam.tags.map(tag => (
                <span key={tag} style={styles.tag}>{tag}</span>
              ))}
            </div>
            
            <h3 style={styles.examTitle}>{exam.title}</h3>
            
            <div style={styles.metaInfo}>
              <div style={styles.metaItem}>
                <Clock size={16} /> {exam.duration} phút
              </div>
              <div style={styles.metaItem}>
                <FileText size={16} /> {exam.questionsCount} câu hỏi
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%' }}
              onClick={() => navigate(`/exam/${exam.id}`)}
            >
              Vào thi ngay
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  hero: {
    textAlign: 'center',
    marginBottom: '3rem',
    padding: '2rem',
    backgroundColor: 'var(--white)',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  },
  title: {
    fontSize: '2rem',
    color: 'var(--primary)',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '1.5rem',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  examCard: {
    display: 'flex',
    flexDirection: 'column',
  },
  tagContainer: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  },
  subjectTag: {
    backgroundColor: 'var(--primary-hover)',
    color: 'var(--white)',
    padding: '0.25rem 0.75rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  },
  tag: {
    backgroundColor: 'var(--bg-color)',
    color: 'var(--text-secondary)',
    padding: '0.25rem 0.75rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  examTitle: {
    fontSize: '1.1rem',
    marginBottom: '1rem',
    lineHeight: '1.4',
    flexGrow: 1,
  },
  metaInfo: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1.5rem',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  }
};

export default Home;
