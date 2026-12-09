import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import '../styles/reels.css'

function Home() {
  const [videos, setVideos] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const feedRef = useRef(null)
  const videoRefs = useRef([])

  useEffect(() => {
    let isMounted = true

    axios.get('/api/auth/', { withCredentials: true })
      .then(({ data }) => {
        if (isMounted) {
          setVideos((data.food || []).map((food) => ({
            id: food._id,
            src: food.video,
            description: food.desc || food.name,
            storeUrl: '/Createfood',
          })))
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              'Unable to load food videos. Please try again.',
          )
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    const feed = feedRef.current
    if (!feed || videos.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { root: feed, threshold: 0.65 },
    )

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video)
    })

    return () => observer.disconnect()
  }, [foodItems])

  if (isLoading) {
    return <main className="reels-status">Loading food videos…</main>
  }

  if (error) {
    return (
      <main className="reels-status">
        <p>{error}</p>
        <Link to="/user/login">Log in</Link>
      </main>
    )
  }

  if (videos.length === 0) {
    return <main className="reels-status">No food videos yet. Check back soon.</main>
  }

  return (
    <main className="reels-page">
      <div className="reels-feed" ref={feedRef} aria-label="Food videos">
        {videos.map((video, index) => (
          <article className="reel" key={video.id || `${video.src}-${index}`}>
            {video.src ? (
              <video
                aria-label="Food video"
                className="reel-video"
                loop
                muted
                playsInline
                preload={index === 0 ? 'auto' : 'metadata'}
                ref={(element) => {
                  videoRefs.current[index] = element
                }}
                src={video.src}
              />
            ) : (
              <div className="reel-video reel-video-empty" />
            )}
            <div className="reel-shade" />
            <div className="reel-content">
              <p className="reel-description">{video.description}</p>
              <Link className="reel-store-button" to={video.storeUrl}>
                Visit store
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Home
