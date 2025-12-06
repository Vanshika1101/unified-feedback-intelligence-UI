import Card from '@/components/Card'
import Button from '@/components/Button'
import Link from 'next/link'

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-3xl w-full">
        <Card title="About This Project">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            This is a Next.js boilerplate application with TypeScript and Tailwind CSS.
            It includes a modern setup with the App Router, reusable components, and
            a clean project structure.
          </p>
          <div className="mt-6">
            <Link href="/">
              <Button variant="primary">Go Back Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  )
}

