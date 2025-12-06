import Link from 'next/link'
import Button from '@/components/Button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to Unified Feedback Intelligence
        </h1>
        <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-8">
          A modern Next.js application ready for development
        </p>
        <div className="flex justify-center mb-8">
          <Link href="/dashboard">
            <Button variant="primary" className="text-lg px-8 py-3">
              Go to Dashboard
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">Fast</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Built with Next.js 14 for optimal performance
            </p>
          </div>
          <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">Modern</h2>
            <p className="text-gray-600 dark:text-gray-400">
              TypeScript and Tailwind CSS for type-safe, beautiful UIs
            </p>
          </div>
          <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">Scalable</h2>
            <p className="text-gray-600 dark:text-gray-400">
              App Router architecture for easy scaling
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

