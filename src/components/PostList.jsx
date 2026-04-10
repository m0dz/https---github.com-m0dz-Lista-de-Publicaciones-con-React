import { useState, useEffect } from 'react'

function PostList() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts')
                if (!response.ok) throw new Error('Error al obtener las publicaciones')
                const data = await response.json()
                setPosts(data.slice(0, 12)) // 12 para grid 3x4
                setError(null)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchPosts()
    }, [])

    // Loading 
    if (loading) {
        return (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div className="col" key={i}>
                        <div className="fragment h-100 shimmer" style={{ animationDelay: `${i * 0.1}s` }}></div>
                    </div>
                ))}
            </div>
        )
    }

    // Error 
    if (error) {
        return (
            <div className="alert" role="alert" style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5'
            }}>
                <h5 className="mb-2">⚠️ Connection Fragmented</h5>
                <p className="mb-3 small">{error}</p>
                <button
                    className="btn btn-sm"
                    onClick={() => window.location.reload()}
                    style={{
                        background: 'rgba(99, 102, 241, 0.2)',
                        border: '1px solid rgba(99, 102, 241, 0.4)',
                        color: '#c7d2fe'
                    }}
                >
                    Reinitialize Stream
                </button>
            </div>
        )
    }

    // Posteos
    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {posts.map((post, index) => (
                <div className="col" key={post.id}>
                    <article
                        className="fragment h-100 p-4 d-flex flex-column"
                        style={{ animationDelay: `${index * 0.08}s` }}
                        onLoad={(e) => e.currentTarget.classList.add('visible')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.setProperty('--glow-intensity', '1')
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.setProperty('--glow-intensity', '0')
                        }}
                    >
                        {/* Header del Card */}
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <span className="font-mono" style={{ color: '#818cf8', opacity: 0.6, fontSize: '0.7rem' }}>
                                ID // 00{post.id.toString().padStart(2, '0')}
                            </span>
                            <div className="d-flex align-items-center justify-content-center"
                                style={{
                                    width: '28px', height: '28px',
                                    borderRadius: '50%',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    transition: 'transform 0.4s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(45deg)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#6b7280' }}>
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>
                        </div>

                        {/* Título */}
                        <h3 className="h6 fw-semibold mb-3 text-balance"
                            style={{ color: 'rgba(249, 250, 251, 0.95)', lineHeight: 1.4 }}
                            onMouseEnter={(e) => e.target.style.color = '#fff'}
                            onMouseLeave={(e) => e.target.style.color = 'rgba(249, 250, 251, 0.95)'}
                        >
                            {post.title}
                        </h3>

                        {/* Cuerpo */}
                        <p className="text-secondary small flex-grow-1 line-clamp-3 mb-4" style={{ fontWeight: 300, lineHeight: 1.7 }}>
                            {post.body}
                        </p>

                        {/* Footer del Card */}
                        <div className="pt-3 border-top d-flex align-items-center justify-content-between"
                            style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <div className="d-flex" style={{ marginLeft: '-4px' }}>
                                {[1, 2].map((n) => (
                                    <div key={n} className="rounded-circle border" style={{
                                        width: '22px', height: '22px',
                                        backgroundColor: n === 1 ? 'rgba(99, 102, 241, 0.25)' : 'rgba(168, 85, 247, 0.25)',
                                        borderColor: n === 1 ? 'rgba(99, 102, 241, 0.4)' : 'rgba(168, 85, 247, 0.4)',
                                        marginLeft: '-6px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.6rem', color: '#a5b4fc'
                                    }}>
                                        {n}
                                    </div>
                                ))}
                            </div>
                            <span className="font-mono" style={{ fontSize: '0.6rem', color: '#4b5563', textTransform: 'uppercase' }}>
                                Status: Encrypted
                            </span>
                        </div>
                    </article>
                </div>
            ))}
        </div>
    )
}

export default PostList