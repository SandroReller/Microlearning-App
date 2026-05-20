export default function ProgressCard({
  completedCount,
  remainingUntilReward,
  progressPercent,
  accuracyText,
  onReset,
}) {
  return (
    <div className='card'>
      <h2>Fortschritt</h2>
      <div className='stats-grid'>
        <div className='stat-box'>
          <span className='stat-label'>Abgeschlossen</span>
          <strong>{completedCount}</strong>
        </div>
        <div className='stat-box'>
          <span className='stat-label'>Bis Belohnung</span>
          <strong>{remainingUntilReward}</strong>
        </div>
        <div className='stat-box'>
          <span className='stat-label'>Trefferquote</span>
          <strong>{accuracyText}</strong>
        </div>
      </div>

      <div className='progress-wrap'>
        <div className='progress-bar'>
          <div className='progress-fill' style={{ width: `${progressPercent}%` }} />
        </div>
        <p className='subtle'>
          {remainingUntilReward > 0
            ? `Noch ${remainingUntilReward} Frage${remainingUntilReward === 1 ? '' : 'n'} bis zur Belohnung.`
            : 'Belohnung freigeschaltet.'}
        </p>
      </div>

      <button className='secondary-button' onClick={onReset}>
        Fortschritt zurücksetzen
      </button>
    </div>
  )
}
