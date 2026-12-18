import { useEffect } from 'react'

const RESUME_DELAY = 2500 // ms setelah pengunjung berhenti menggeser

// Menggulirkan elemen secara otomatis ke samping tanpa putus, sambil tetap bisa
// digeser pengunjung (swipe, drag mouse, trackpad).
// Isi elemen harus berupa TIGA salinan identik yang berurutan; posisi dijaga di
// salinan tengah, lalu dilompatkan sejauh satu salinan agar tampak tanpa ujung.
function useAutoScroll(ref, speed = 40) {
  useEffect(() => {
    const element = ref.current
    if (!element) return undefined
    // Pengguna yang mematikan animasi hanya mendapat gulir manual biasa
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    let lastTime = 0
    let position = 0 // posisi pecahan; scrollLeft sendiri dibulatkan browser
    let hovering = false
    let focused = false
    let dragging = false
    let pausedUntil = 0
    let dragStartX = 0
    let dragStartScroll = 0

    const setWidth = () => element.scrollWidth / 3
    const pauseForAWhile = () => {
      pausedUntil = performance.now() + RESUME_DELAY
    }

    // Jaga posisi di salinan tengah: [1 x lebar, 2 x lebar)
    const normalize = () => {
      const width = setWidth()
      if (!width) return
      if (element.scrollLeft >= width * 2) element.scrollLeft -= width
      else if (element.scrollLeft < width) element.scrollLeft += width
    }

    const tick = (time) => {
      const delta = lastTime ? Math.min(time - lastTime, 64) : 0
      lastTime = time

      const idle = !hovering && !focused && !dragging && time > pausedUntil
      if (idle) {
        const width = setWidth()
        position += (speed * delta) / 1000
        if (width && position >= width * 2) position -= width
        element.scrollLeft = position
      }
      frame = requestAnimationFrame(tick)
    }

    // Geseran dari pengunjung: ikuti posisinya, tunda gulir otomatis
    const onScroll = () => {
      if (Math.abs(element.scrollLeft - position) > 2) {
        position = element.scrollLeft
        pauseForAWhile()
        normalize()
        position = element.scrollLeft
      }
    }

    const onPointerEnter = (event) => {
      if (event.pointerType === 'mouse') hovering = true
    }
    const onPointerLeave = (event) => {
      if (event.pointerType === 'mouse') hovering = false
    }

    const onPointerDown = (event) => {
      pauseForAWhile()
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      // Cegah seleksi teks / drag gambar bawaan browser mengambil alih tarikan
      event.preventDefault()
      dragging = true
      dragStartX = event.clientX
      dragStartScroll = element.scrollLeft
      element.setPointerCapture(event.pointerId)
      element.classList.add('is-dragging')
    }
    const onPointerMove = (event) => {
      if (!dragging) return
      element.scrollLeft = dragStartScroll - (event.clientX - dragStartX)
    }
    const onPointerEnd = () => {
      if (!dragging) return
      dragging = false
      element.classList.remove('is-dragging')
      pauseForAWhile()
    }

    const preventNative = (event) => event.preventDefault()

    const onFocusIn = () => {
      focused = true
    }
    const onFocusOut = () => {
      focused = false
    }

    // Mulai dari salinan tengah
    element.scrollLeft = setWidth()
    position = element.scrollLeft
    frame = requestAnimationFrame(tick)

    element.addEventListener('scroll', onScroll, { passive: true })
    element.addEventListener('pointerenter', onPointerEnter)
    element.addEventListener('pointerleave', onPointerLeave)
    element.addEventListener('pointerdown', onPointerDown)
    element.addEventListener('pointermove', onPointerMove)
    element.addEventListener('pointerup', onPointerEnd)
    element.addEventListener('pointercancel', onPointerEnd)
    element.addEventListener('dragstart', preventNative)
    element.addEventListener('wheel', pauseForAWhile, { passive: true })
    element.addEventListener('touchstart', pauseForAWhile, { passive: true })
    element.addEventListener('focusin', onFocusIn)
    element.addEventListener('focusout', onFocusOut)

    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('scroll', onScroll)
      element.removeEventListener('pointerenter', onPointerEnter)
      element.removeEventListener('pointerleave', onPointerLeave)
      element.removeEventListener('pointerdown', onPointerDown)
      element.removeEventListener('pointermove', onPointerMove)
      element.removeEventListener('pointerup', onPointerEnd)
      element.removeEventListener('pointercancel', onPointerEnd)
      element.removeEventListener('dragstart', preventNative)
      element.removeEventListener('wheel', pauseForAWhile)
      element.removeEventListener('touchstart', pauseForAWhile)
      element.removeEventListener('focusin', onFocusIn)
      element.removeEventListener('focusout', onFocusOut)
      element.classList.remove('is-dragging')
    }
  }, [ref, speed])
}

export default useAutoScroll
