"use client"

import { useEffect, useRef } from "react"

type Dot = { x: number; y: number; dx: number; dy: number; vx: number; vy: number }
type Ripple = { x: number; y: number; age: number }

export function DotGridBackground({ glow = true, interactive = true }: { glow?: boolean; interactive?: boolean } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !root || !context) return

    const spacing = 22
    const dots: Dot[] = []
    const ripples: Ripple[] = []
    const pointer = { x: -1000, y: -1000, active: false }
    let width = 0
    let height = 0
    let frame = 0
    let running = false
    let lastTime = 0

    const resize = () => {
      const bounds = root.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots.length = 0
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0 })
        }
      }
    }

    const localPoint = (event: PointerEvent) => {
      const bounds = root.getBoundingClientRect()
      const x = event.clientX - bounds.left
      const y = event.clientY - bounds.top
      return x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height ? { x, y } : null
    }

    const onPointerMove = (event: PointerEvent) => {
      const point = localPoint(event)
      if (point) {
        pointer.x = point.x
        pointer.y = point.y
        pointer.active = true
      } else {
        pointer.active = false
      }
    }

    const onPointerLeave = () => { pointer.active = false }
    const onClick = (event: MouseEvent) => {
      const point = localPoint(event as unknown as PointerEvent)
      if (point) ripples.push({ ...point, age: 0 })
    }

    const draw = (time: number) => {
      if (!running) return
      const delta = Math.min((time - lastTime) / 16.67 || 1, 2)
      lastTime = time
      context.clearRect(0, 0, width, height)

      for (const dot of dots) {
        let pushX = 0
        let pushY = 0
        if (pointer.active) {
          const x = dot.x + dot.dx - pointer.x
          const y = dot.y + dot.dy - pointer.y
          const distance = Math.hypot(x, y)
          const reach = 112
          if (distance < reach && distance > 0) {
            const force = ((reach - distance) / reach) * 4
            pushX += (x / distance) * force
            pushY += (y / distance) * force
          }
        }

        for (const ripple of ripples) {
          const x = dot.x + dot.dx - ripple.x
          const y = dot.y + dot.dy - ripple.y
          const distance = Math.hypot(x, y)
          const radius = ripple.age * 8
          const difference = Math.abs(distance - radius)
          if (difference < 26 && distance > 0) {
            const force = (1 - difference / 26) * (1 - ripple.age / 45) * 5
            pushX += (x / distance) * force
            pushY += (y / distance) * force
          }
        }

        dot.vx += (pushX - dot.dx * 0.18) * delta
        dot.vy += (pushY - dot.dy * 0.18) * delta
        dot.vx *= 0.88
        dot.vy *= 0.88
        dot.dx += dot.vx * delta
        dot.dy += dot.vy * delta

        const distance = pointer.active ? Math.hypot(dot.x + dot.dx - pointer.x, dot.y + dot.dy - pointer.y) : Infinity
        const proximity = Math.max(0, 1 - distance / 112)
        const displacement = Math.min(1, Math.hypot(dot.dx, dot.dy) / 12)
        const alpha = 0.14 + proximity * 0.28 + displacement * 0.14
        const radius = 1 + proximity * 0.35 + displacement * 0.15
        context.beginPath()
        context.arc(dot.x + dot.dx, dot.y + dot.dy, radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(58, 82, 116, ${alpha})`
        context.fill()
      }

      for (const ripple of ripples) ripple.age += delta
      while (ripples.length && ripples[0].age > 45) ripples.shift()
      frame = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (running) return
      running = true
      lastTime = 0
      frame = window.requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      window.cancelAnimationFrame(frame)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(root)
    const intersectionObserver = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop())
    intersectionObserver.observe(root)
    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("pointerleave", onPointerLeave)
      window.addEventListener("click", onClick)
    }

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("pointerleave", onPointerLeave)
        window.removeEventListener("click", onClick)
      }
    }
  }, [interactive])

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {glow && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_18%,rgb(243_112_33/0.13),transparent_44%)]" />}
    </div>
  )
}
