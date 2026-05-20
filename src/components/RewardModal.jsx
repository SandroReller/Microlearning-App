export default function RewardModal({ title, videoUrl, onClose }) {
  return (
    <div className='modal-backdrop'>
      <div className='modal card'>
        <div className='modal-header'>
          <div>
            <p className='eyebrow'>Belohnung</p>
            <h2>{title}</h2>
          </div>
          <button className='icon-button' onClick={onClose} aria-label='Schliessen'>
            ×
          </button>
        </div>

        <p className='subtle'>
          Du hast 10 Einheiten abgeschlossen. Als Belohnung wird jetzt ein kurzes Video angezeigt.
        </p>

        <div className='video-frame'>
          <iframe
            src={videoUrl}
            title={title}
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            allowFullScreen
          />
        </div>

        <div className='modal-actions'>
          <button className='primary-button' onClick={onClose}>
            Weiterlernen
          </button>
        </div>
      </div>
    </div>
  )
}
