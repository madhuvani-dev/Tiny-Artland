'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AuthGuard } from '@/components/auth-guard'
import { ParticlesBackground } from '@/components/particles-background'
import { rooms } from '@/lib/rooms'

export default function HomePage() {
  const router = useRouter()
  const [taps, setTaps] = useState(0)

  function handleCakeTap() {
    setTaps((prev) => {
      const next = prev + 1
      if (next >= 7) {
        router.push('/secret')
        return 0
      }
      return next
    })
  }

  return (
    <AuthGuard>
      <main className="relative min-h-dvh overflow-hidden px-6 py-16">
        <ParticlesBackground />

        <div className="mx-auto max-w-3xl">
          <header className="animate-fade-in mb-10 text-center">
            <h1 className="font-serif text-4xl font-semibold leading-tight text-balance text-glow-gold sm:text-5xl">
              Welcome, <br className="sm:hidden" />
              Annaya <span className="text-gold">&hearts;</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Every memory has its own little home. Choose one.
            </p>
          </header>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {rooms.map((room, i) => (
              <Link
                key={room.slug}
                href={`/rooms/${room.slug}`}
                style={{ animationDelay: `${i * 90}ms` }}
                className="glass animate-fade-in-up group flex flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:glow-purple sm:p-8"
              >
                <span className="text-3xl transition-transform duration-300 group-hover:scale-110 sm:text-4xl">
                  {room.emoji}
                </span>
                <span className="font-serif text-base leading-snug text-balance text-foreground/90 sm:text-lg">
                  {room.title}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCakeTap}
          aria-label="A little secret"
          className="fixed bottom-5 right-5 z-20 select-none rounded-full p-2 text-xl opacity-25 transition-opacity duration-300 hover:opacity-60 focus:outline-none focus-visible:opacity-70"
        >
          {'\uD83C\uDF82'}
        </button>
      </main>
    </AuthGuard>
  )
}
