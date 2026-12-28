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
import { getTRexPreviewSvg, startTRex, trexVariants } from '../../lib/trex'

const send = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }))

export function TRexPet() {
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [pet, setPet] = useState({ variant: 'teal', sleeping: false, docked: false })

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    const openPicker = () => setOpen(true)
    const onState = (event) => {
      if (event.detail) setPet(event.detail)
    }

    window.addEventListener('trex:open-picker', openPicker)
    window.addEventListener('trex:state', onState)

    const sync = () => {
      stop?.()
      stop = undefined
      setOpen(false)
      setEnabled(!reducedMotion.matches)
      if (!reducedMotion.matches) {
        stop = startTRex()
      }
    }

    sync()
    reducedMotion.addEventListener?.('change', sync)

    return () => {
      stop?.()
      reducedMotion.removeEventListener?.('change', sync)
      window.removeEventListener('trex:open-picker', openPicker)
      window.removeEventListener('trex:state', onState)
    }
  }, [])

  useEffect(() => {
    send('trex:pause', open)
  }, [open])

  if (!enabled) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-xs p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="mt-1 text-center text-lg font-semibold font-ubuntu">
            Choose Your T-Rex
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-[hsl(var(--muted-foreground))]">
            Pick a dinosaur color to keep, or randomize it.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-auto my-5 grid w-fit grid-cols-5 gap-2.5">
          {trexVariants.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={pet.variant === id}
              title={label}
              onClick={() => {
                send('trex:set-variant', id)
                setOpen(false)
              }}
              className="el-focus-styles size-10 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.45)] p-1.5 hover:bg-[hsl(var(--accent))] aria-pressed:ring-2 aria-pressed:ring-[hsl(var(--ring))] cursor-pointer"
              dangerouslySetInnerHTML={{ __html: getTRexPreviewSvg(id) }}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-[hsl(var(--border))] pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              send('trex:random')
              setOpen(false)
            }}
          >
            <Shuffle aria-hidden="true" className="mr-2 size-4" />
            Random color
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={pet.docked}
            onClick={() => {
              send('trex:toggle-sleep')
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
              ? 'Wake T-Rex'
              : 'Put T-Rex to sleep'}
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-[hsl(var(--muted-foreground))]">
          {pet.docked
            ? 'Your T-Rex rests beside your avatar on mobile.'
            : 'Drag to move. Right-click for colors. Double-click to sleep or wake.'}
        </p>
      </DialogContent>
    </Dialog>
  )
}
