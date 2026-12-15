import React, { useState, useEffect } from 'react';
import { StudentProfile, TOPICS, TopicInfo } from './data/curriculumData';
import { Header } from './components/Header';
import { LoginScreen } from './components/LoginScreen';
import { LessonList } from './components/LessonList';
import { TopicDetailView } from './components/TopicDetailView';
import { FlashCardModal } from './components/FlashCardModal';

export default function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() => {
    const saved = localStorage.getItem('social_student');
    return saved ? JSON.parse(saved) : null;
  });

  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [completedTopics, setCompletedTopics] = useState<number[]>(() => {
    const saved = localStorage.getItem('social_completed');
    return saved ? JSON.parse(saved) : [];
  });

  // Track whether student can take quiz (must enter lesson / review first)
  const [canTakeQuizMap, setCanTakeQuizMap] = useState<Record<number, boolean>>({});
  const [flashcardModalTopic, setFlashcardModalTopic] = useState<TopicInfo | null>(null);

  useEffect(() => {
    if (student) {
      localStorage.setItem('social_student', JSON.stringify(student));
    } else {
      localStorage.removeItem('social_student');
    }
  }, [student]);

  useEffect(() => {
    localStorage.setItem('social_completed', JSON.stringify(completedTopics));
  }, [completedTopics]);

  const handleLogin = (profile: StudentProfile) => {
    setStudent(profile);
  };

  const handleSelectTopic = (topicId: number) => {
    setSelectedTopicId(topicId);
    // Enable quiz for this topic since they entered the lesson
    setCanTakeQuizMap(prev => ({ ...prev, [topicId]: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishQuiz = (topicId: number, score: number) => {
    if (!completedTopics.includes(topicId)) {
      setCompletedTopics(prev => [...prev, topicId]);
    }
    // Lock quiz again until they re-enter lesson
    setCanTakeQuizMap(prev => ({ ...prev, [topicId]: false }));
  };

  const currentTopic = TOPICS.find(t => t.id === selectedTopicId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      <Header
        student={student}
        onGoHome={() => setSelectedTopicId(null)}
        currentTopicTitle={currentTopic?.title}
      />

      <main className="pb-16 pt-2">
        {!student ? (
          <LoginScreen onLogin={handleLogin} />
        ) : selectedTopicId === null || !currentTopic ? (
          <LessonList
            completedTopics={completedTopics}
            onSelectTopic={handleSelectTopic}
            onOpenFlashCards={(topic) => setFlashcardModalTopic(topic)}
          />
        ) : (
          <TopicDetailView
            topic={currentTopic}
            student={student}
            canTakeQuiz={canTakeQuizMap[currentTopic.id] || false}
            onFinishQuiz={handleFinishQuiz}
            onBackHome={() => setSelectedTopicId(null)}
          />
        )}
      </main>

      {flashcardModalTopic && (
        <FlashCardModal
          topicTitle={flashcardModalTopic.title}
          flashcards={flashcardModalTopic.flashcards}
          onClose={() => setFlashcardModalTopic(null)}
        />
      )}
    </div>
  );
}
