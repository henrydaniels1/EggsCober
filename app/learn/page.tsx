import { LearnContent } from '@/components/learn-content'

export const metadata = {
  title: 'Learning Center | Poultry Farm Knowledge',
  description: 'Learn about poultry farm management, best practices, and layer care guidelines',
}

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Learning Center</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Master the fundamentals of layer management and poultry farm operations. Our comprehensive guides will help you build a successful and sustainable egg production business.
          </p>
        </div>

        <LearnContent />
      </div>
    </main>
  )
}
