import { Link } from 'react-router-dom'
import { Play, Plus, FolderHeart } from 'lucide-react'

export default function Collections() {
  const mockCollections = [
    { id: '1', name: 'Web Development', videoCount: 12, color: 'bg-blue-500' },
    { id: '2', name: 'Design Tutorials', videoCount: 8, color: 'bg-purple-500' },
    { id: '3', name: 'Cooking Videos', videoCount: 15, color: 'bg-green-500' },
  ]

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <nav className="bg-white dark:bg-neutral-800 shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-videos-500 rounded-md flex items-center justify-center">
                <Play className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-videos-600 dark:text-videos-400">Lexi Videos</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link to="/library" className="text-neutral-700 dark:text-neutral-300 hover:text-videos-500">
                Library
              </Link>
              <Link to="/auth/login" className="text-neutral-700 dark:text-neutral-300 hover:text-videos-500">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-display-md">Collections</h1>
          <button className="btn btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Collection
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCollections.map((collection) => (
            <div key={collection.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
              <div className={`${collection.color} rounded-md aspect-video flex items-center justify-center mb-4`}>
                <FolderHeart className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{collection.name}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {collection.videoCount} videos
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
