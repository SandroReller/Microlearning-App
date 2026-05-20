import { useEffect, useMemo, useState } from 'react'
import { lessons, rewardVideo } from './data'
import Header from './components/Header'
import ProgressCard from './components/ProgressCard'
import VideoCard from './components/VideoCard'
import QuizCard from './components/QuizCard'
import RewardModal from './components/RewardModal'

const STORAGE_KEY = 'microlearning-app-state'

const initialState = {
  currentLessonIndex: 0,
  completedCount: 0,
  correctAnswers: 0,
  rewardUnlocked: false,
}

export default function App() {
  const [state, setState] = useState(initialState)
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setState(JSON.parse(saved))
      } catch (error) {
        console.error('Fehler beim Laden des Speichers:', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const currentLesson = lessons[state.currentLessonIndex]
  const remainingUntilReward = Math.max(0, 10 - state.completedCount)
  const progressPercent = Math.min((state.completedCount / 10) * 100, 100)

  const accuracyText = useMemo(() => {
    if (state.completedCount === 0) return 'Noch keine Daten'
    const percent = Math.round((state.correctAnswers / state.completedCount) * 100)
    return `${percent}% richtig`
  }, [state.completedCount, state.correctAnswers])

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === currentLesson.answer
    setLastAnswerCorrect(isCorrect)

    setState((prev) => {
      const nextCompleted = prev.completedCount + 1
      const nextLessonIndex = (prev.currentLessonIndex + 1) % lessons.length

      return {
        ...prev,
        currentLessonIndex: nextLessonIndex,
        completedCount: nextCompleted,
        correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
        rewardUnlocked: nextCompleted > 0 && nextCompleted % 10 === 0,
      }
    })
  }

  const closeReward = () => {
    setState((prev) => ({ ...prev, rewardUnlocked: false }))
  }

  const resetProgress = () => {
    setState(initialState)
    setLastAnswerCorrect(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <div className='app-shell'>
      <Header />
      <main className='layout'>
        <section className='left-column'>
          <ProgressCard
            completedCount={state.completedCount}
            remainingUntilReward={remainingUntilReward}
            progressPercent={progressPercent}
            accuracyText={accuracyText}
            onReset={resetProgress}
          />
          <VideoCard
            title={currentLesson.videoTitle}
            lessonTitle={currentLesson.title}
            videoUrl={currentLesson.videoUrl}
          />
        </section>

        <section className='right-column'>
          <QuizCard
            lesson={currentLesson}
            onAnswer={handleAnswer}
            lastAnswerCorrect={lastAnswerCorrect}
          />
        </section>
      </main>

      {state.rewardUnlocked && (
        <RewardModal
          title={rewardVideo.title}
          videoUrl={rewardVideo.videoUrl}
          onClose={closeReward}
        />
      )}
    </div>
  )
}
