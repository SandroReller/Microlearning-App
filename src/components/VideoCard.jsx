export default function VideoCard({ title, lessonTitle, videoUrl }) {
  return (
    <div className='card'>
      <h2>{title}</h2>
      <p className='subtle'>Thema: {lessonTitle}</p>
      <div className='video-frame'>
        <iframe
          src={videoUrl}
          title={title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
        />
      </div>
    </div>
  )
}
