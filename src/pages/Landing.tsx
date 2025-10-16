import { Link } from 'react-router-dom'
import { Play, Library, FolderHeart } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-videos-50 to-videos-100 dark:from-neutral-900 dark:to-neutral-800">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-videos-500 rounded-md flex items-center justify-center">
              <Play className="w-10 h-10 text-white" fill="white" />
            </div>
          </div>

          <h1 className="text-display-lg font-bold text-videos-700 dark:text-videos-400 mb-4">
            Lexi Videos
          </h1>

          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-8 max-w-2xl mx-auto">
            Your personal video library powered by AI. Organize, search, and interact with your video content like never before.
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Link
              to="/auth/login"
              className="btn btn-primary px-6 py-3 text-lg"
            >
              Get Started
            </Link>
            <Link
              to="/library"
              className="btn btn-secondary px-6 py-3 text-lg"
            >
              Browse Library
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Library className="w-12 h-12 text-videos-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Video Library</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Organize and manage all your videos in one place
              </p>
            </div>

            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FolderHeart className="w-12 h-12 text-videos-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Collections</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Create custom collections for different topics
              </p>
            </div>

            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Play className="w-12 h-12 text-videos-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Chat with videos and get instant answers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
