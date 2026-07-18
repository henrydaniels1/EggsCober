import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function NavHeader() {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-foreground hover:text-primary transition-colors">
          🐔 EggFarm
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/learn" className="text-muted-foreground hover:text-foreground transition-colors">
            Learn
          </Link>
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Shop
          </Link>
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  )
}
