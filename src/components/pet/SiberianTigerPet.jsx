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
import { startSiberianTiger, TIGER_SPRITES, tigerVariants } from '../../lib/tiger'

const send = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }))

export function SiberianTigerPet() {
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [pet, setPet] = useState({ variant: 'white', sleeping: false, docked: false })

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    const openPicker = () => setOpen(true)
    const onState = (event) => {
      if (event.detail) setPet(event.detail)
    }

    window.addEventListener('tiger:open-picker', openPicker)
    window.addEventListener('tiger:state', onState)

    const sync = () => {
      stop?.()
      stop = undefined
      setOpen(false)
      setEnabled(!reducedMotion.matches)
      if (!reducedMotion.matches) {
        stop = startSiberianTiger()
      }
    }

    sync()
    reducedMotion.addEventListener?.('change', sync)

    return () => {
      stop?.()
      reducedMotion.removeEventListener?.('change', sync)
      window.removeEventListener('tiger:open-picker', openPicker)
      window.removeEventListener('tiger:state', onState)
    }
  }, [])

  useEffect(() => {
    send('tiger:pause', open)
  }, [open])

  if (!enabled) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-sm p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="mt-1 text-center text-lg font-semibold font-ubuntu">
            White Siberian Tiger
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-[hsl(var(--muted-foreground))]">
            Pick a realistic coat tone, or keep the natural Snow White tiger.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-auto my-5 grid grid-cols-5 gap-2">
          {tigerVariants.map(({ id, label, filter }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={pet.variant === id}
              title={label}
              onClick={() => {
                send('tiger:set-variant', id)
                setOpen(false)
              }}
              className="el-focus-styles flex h-12 w-full items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.55)] p-1 hover:bg-[hsl(var(--accent))] aria-pressed:ring-2 aria-pressed:ring-[hsl(var(--ring))] cursor-pointer"
            >
              <img
                src={TIGER_SPRITES.sit}
                alt={label}
                className="h-full w-full object-contain pointer-events-none select-none"
                style={{ filter }}
              />
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-[hsl(var(--border))] pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              send('tiger:random')
              setOpen(false)
            }}
          >
            <Shuffle aria-hidden="true" className="mr-2 size-4" />
            Random coat
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={pet.docked}
            onClick={() => {
              send('tiger:toggle-sleep')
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
              ? 'Wake tiger'
              : 'Put tiger to sleep'}
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-[hsl(var(--muted-foreground))]">
          {pet.docked
            ? 'Your White Siberian Tiger rests beside your avatar on mobile.'
            : 'Drag to move. Right-click for coats. Double-click to sleep or wake.'}
        </p>
      </DialogContent>
    </Dialog>
  )
}
