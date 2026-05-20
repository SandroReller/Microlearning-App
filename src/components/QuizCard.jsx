import { useEffect, useState } from 'react'

export default function QuizCard({ lesson, onAnswer, lastAnswerCorrect }) {
  const [selected, setSelected] = useState('')

  useEffect(() => {
    setSelected('')
  }, [lesson.id])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!selected) return
    onAnswer(selected)
  }

  return (
    <div className='card'>
      <h2>Quiz</h2>
      <p className='question-text'>{lesson.question}</p>

      <form onSubmit={handleSubmit} className='quiz-form'>
        <div className='option-list'>
          {lesson.options.map((option) => (
            <label key={option} className={`option-item ${selected === option ? 'selected' : ''}`}>
              <input
                type='radio'
                name='quiz-option'
                value={option}
                checked={selected === option}
                onChange={(e) => setSelected(e.target.value)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>

        <button className='primary-button' type='submit' disabled={!selected}>
          Antwort prüfen
        </button>
      </form>

      {lastAnswerCorrect !== null && (
        <p className={lastAnswerCorrect ? 'feedback success' : 'feedback error'}>
          {lastAnswerCorrect ? 'Richtig beantwortet.' : 'Nicht ganz richtig, aber weiter geht’s.'}
        </p>
      )}
    </div>
  )
}
