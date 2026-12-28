import { useEffect, useState } from 'react'
import { Moon, Shuffle, Sun } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/Dialog'
import { Button } from '../ui/Button'
import { getPetSpriteUrl, petVariants, startOneko } from '../../lib/oneko'

const send = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }))

/**
 * Exact replica of SanskarGupta.dev src/components/pet-cat.tsx
 * Defaults to the 32x32 pixel White Siberian Tiger sprite.
 */
export function PetCat() {
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [pet, setPet] = useState({ variant: 'white-tiger', sleeping: false, docked: false })

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    const openPicker = () => setOpen(true)
    const onState = (event) => {
      if (event.detail) setPet(event.detail)
    }

    window.addEventListener('oneko:open-picker', openPicker)
    window.addEventListener('oneko:state', onState)

    const sync = () => {
      stop?.()
      stop = undefined
      setOpen(false)
      setEnabled(!reducedMotion.matches)
      if (!reducedMotion.matches) {
        stop = startOneko()
      }
    }

    sync()
    reducedMotion.addEventListener?.('change', sync)

    return () => {
      stop?.()
      reducedMotion.removeEventListener?.('change', sync)
      window.removeEventListener('oneko:open-picker', openPicker)
      window.removeEventListener('oneko:state', onState)
    }
  }, [])

  useEffect(() => {
    send('oneko:pause', open)
  }, [open])

  if (!enabled) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-xs p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="mt-1 text-center text-lg font-semibold font-ubuntu">
            Choose Companion
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-[hsl(var(--muted-foreground))]">
            White Siberian Tiger is default. Pick another or shuffle anytime.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-auto my-5 grid w-fit grid-cols-3 gap-4">
          {petVariants.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={pet.variant === id}
              title={label}
              onClick={() => {
                send('oneko:set-variant', id)
                setOpen(false)
              }}
              className="el-focus-styles size-9 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.4)] hover:bg-[hsl(var(--accent))] aria-pressed:ring-2 aria-pressed:ring-[hsl(var(--ring))] cursor-pointer"
              style={{
                backgroundImage: `url(${getPetSpriteUrl(id)})`,
                backgroundPosition: '-96px -96px',
                backgroundRepeat: 'no-repeat',
                imageRendering: 'pixelated',
              }}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-[hsl(var(--border))] pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              send('oneko:random')
              setOpen(false)
            }}
          >
            <Shuffle aria-hidden="true" className="mr-2 size-4" />
            Random on refresh
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={pet.docked}
            onClick={() => {
              send('oneko:toggle-sleep')
              setOpen(false)
            }}
          >
            {pet.sleeping ? (
              <Sun aria-hidden="true" className="mr-2 size-4" />
            ) : (
              <Moon aria-hidden="true" className="mr-2 size-4" />
            )}
            {pet.docked
              ? 'Resting beside the logo'
              : pet.sleeping
              ? 'Wake companion'
              : 'Put companion to sleep'}
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-[hsl(var(--muted-foreground))]">
          {pet.docked
            ? 'Your companion stays beside the logo on this device.'
            : 'Drag to move. Right-click to choose. Double-click to sleep or wake.'}
        </p>
      </DialogContent>
    </Dialog>
  )
}
