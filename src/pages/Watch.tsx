import { useParams, Link } from 'react-router-dom'
import { Play, ArrowLeft, MessageCircle } from 'lucide-react'

export default function Watch() {
  const { videoId } = useParams()

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <nav className="bg-white dark:bg-neutral-800 shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/library" className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-videos-500">
              <ArrowLeft className="w-5 h-5" />
              Back to Library
            </Link>

            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-videos-500 rounded-md flex items-center justify-center">
                <Play className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-videos-600 dark:text-videos-400">Lexi Videos</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <div className="bg-neutral-800 rounded-md aspect-video flex items-center justify-center mb-4">
                <Play className="w-16 h-16 text-neutral-600" />
              </div>
              <h1 className="text-display-sm mb-2">Video Title (ID: {videoId})</h1>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                This is a placeholder for the video player. In production, this would display the actual video content.
              </p>
              <div className="flex gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                <span>Duration: 15:30</span>
                <span>•</span>
                <span>Added: 2 days ago</span>
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Transcript</h2>
              <div className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                <p>This is where the video transcript would appear...</p>
                <p>Timestamps would be clickable to jump to specific parts of the video.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-4">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="w-5 h-5 text-videos-500" />
                <h2 className="text-xl font-semibold">Chat with Video</h2>
              </div>

              <div className="h-96 bg-neutral-100 dark:bg-neutral-900 rounded-md p-4 mb-4 overflow-y-auto">
                <p className="text-sm text-neutral-600 dark:text-neutral-400 text-center">
                  Ask questions about this video...
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-videos-500"
                />
                <button className="btn btn-primary">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
