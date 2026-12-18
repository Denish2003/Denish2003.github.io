// Pause decorative loops while their area is off screen or the tab is hidden.
export function watchAnimationVisibility(element, animation) {
  let inView = !('IntersectionObserver' in window)
  const sync = () => {
    if (inView && !document.hidden) animation.play()
    else animation.pause()
  }
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        sync()
      })
    : null

  observer?.observe(element)
  document.addEventListener('visibilitychange', sync)
  sync()
  return () => {
    observer?.disconnect()
    document.removeEventListener('visibilitychange', sync)
    animation.pause()
  }
}
