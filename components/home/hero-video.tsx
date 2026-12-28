"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface HeroVideoProps {
  src: string
}

export function HeroVideo({ src }: HeroVideoProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [isPaused, setIsPaused] = React.useState(false)
  const [isReady, setIsReady] = React.useState(false)
  const [hasError, setHasError] = React.useState(false)

  React.useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) {
      video.pause()
      setIsPaused(true)
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (event.matches) {
        video?.pause()
        setIsPaused(true)
      }
    }

    mediaQuery.addEventListener("change", handleMotionChange)
    return () => mediaQuery.removeEventListener("change", handleMotionChange)
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setIsPaused(false)
    } else {
      video.pause()
      setIsPaused(true)
    }
  }

  return (
    <>
      {/* Theme-aware fallback while loading or on video error */}
      <img
        src="/images/salon-lounge-day.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full scale-[1.05] object-cover object-[70%_center] blur-[5px] lg:scale-[1.03] lg:blur-[2px] dark:hidden"
      />
      <img
        src="/images/salon-lounge-night.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full scale-[1.05] object-cover object-[70%_center] blur-[5px] lg:scale-[1.03] lg:blur-[2px] dark:block"
      />

      {!hasError ? (
        <>
          <video
            ref={videoRef}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onCanPlay={() => setIsReady(true)}
            onPlaying={() => setIsReady(true)}
            onError={() => setHasError(true)}
            className={cn(
              "absolute inset-0 h-full w-full scale-[1.05] object-cover object-[70%_center] blur-[5px] transition-opacity duration-700 lg:scale-[1.03] lg:blur-[2px]",
              isReady ? "opacity-100" : "opacity-0"
            )}
          />
          {isReady ? (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isPaused ? "Play background video" : "Pause background video"
              }
              aria-pressed={isPaused}
              className="absolute right-5 bottom-5 z-20 hidden size-10 items-center justify-center rounded-full bg-background/85 text-primary shadow-ambient backdrop-blur-md transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:right-8 sm:bottom-8 md:inline-flex"
            >
              {isPaused ? (
                <PlayIcon
                  className="size-4 translate-x-px"
                  aria-hidden="true"
                />
              ) : (
                <PauseIcon className="size-4" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </>
      ) : null}
    </>
  )
}
