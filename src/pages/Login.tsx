import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'

export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-videos-50 to-videos-100 dark:from-neutral-900 dark:to-neutral-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="card shadow-lg">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-videos-500 rounded-md flex items-center justify-center">
              <Play className="w-8 h-8 text-white" fill="white" />
            </div>
          </div>

          <h2 className="text-display-sm text-center mb-2">Welcome Back</h2>
          <p className="text-center text-neutral-600 dark:text-neutral-400 mb-6">
            Sign in to access your video library
          </p>

          <form className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-videos-500"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-videos-500"
              />
            </div>

            <button type="submit" className="w-full btn btn-primary py-3">
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Don't have an account?{' '}
              <Link to="/" className="text-videos-500 hover:text-videos-600 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
