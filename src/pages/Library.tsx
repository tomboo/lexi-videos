import { Link } from 'react-router-dom'
import { Play, Plus, Search } from 'lucide-react'

export default function Library() {
  const mockVideos = [
    { id: '1', title: 'Introduction to React', thumbnail: 'https://placehold.co/320x180/e11d48/ffffff?text=React+Tutorial', duration: '15:30' },
    { id: '2', title: 'TypeScript Basics', thumbnail: 'https://placehold.co/320x180/be123c/ffffff?text=TypeScript', duration: '22:15' },
    { id: '3', title: 'Tailwind CSS Guide', thumbnail: 'https://placehold.co/320x180/9f1239/ffffff?text=Tailwind+CSS', duration: '18:45' },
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
              <Link to="/collections" className="text-neutral-700 dark:text-neutral-300 hover:text-videos-500">
                Collections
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
          <h1 className="text-display-md">My Library</h1>
          <button className="btn btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add Video
          </button>
        </div>

        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search videos..."
              className="w-full pl-10 pr-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-videos-500"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockVideos.map((video) => (
            <Link key={video.id} to={`/watch/${video.id}`} className="card hover:shadow-lg transition-shadow">
              <div className="relative mb-4 rounded-md overflow-hidden">
                <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-cover" />
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <h3 className="text-lg font-semibold">{video.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
