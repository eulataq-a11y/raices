"use client"

import { useState, useRef, useCallback } from "react"
import Image from "next/image"

interface RecipeImage {
  url: string
  alt: string
}

interface RecipeImageCarouselProps {
  images: RecipeImage[]
  title: string
}

export function RecipeImageCarousel({ images, title }: RecipeImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)
  const isDragging = useRef(false)

  const goToSlide = (index: number) => {
    if (index < 0) index = images.length - 1
    if (index >= images.length) index = 0
    setCurrentIndex(index)
  }

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX
    isDragging.current = true
  }, [])

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!isDragging.current) return
    const endX = e.changedTouches[0].clientX
    const diff = startX.current - endX
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToSlide(currentIndex + 1)
      } else {
        goToSlide(currentIndex - 1)
      }
    }
    isDragging.current = false
  }, [currentIndex])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    startX.current = e.clientX
    isDragging.current = true
  }, [])

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return
    const diff = startX.current - e.clientX
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToSlide(currentIndex + 1)
      } else {
        goToSlide(currentIndex - 1)
      }
    }
    isDragging.current = false
  }, [currentIndex])

  const handleMouseLeave = useCallback(() => {
    isDragging.current = false
  }, [])

  if (images.length === 0) return null

  return (
    <div className="relative h-72 overflow-hidden select-none">
      <div
        ref={containerRef}
        className="relative h-full cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-300 ${
              index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={image.url}
              alt={image.alt || title}
              fill
              className="object-cover"
              draggable={false}
              priority={index === 0}
            />
          </div>
        ))}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Dots indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "w-6 h-2 bg-white"
                  : "w-2 h-2 bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Ir a imagen ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Image counter */}
      {images.length > 1 && (
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-medium z-10">
          {currentIndex + 1}/{images.length}
        </div>
      )}
    </div>
  )
}
