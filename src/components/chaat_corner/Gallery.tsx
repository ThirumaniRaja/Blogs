import { X } from 'lucide-react'
import { useState } from 'react'
import bhelPuriImg from '@/assets/chaat_corner/bhel-puri.webp'
import dahiPuriImg from '@/assets/chaat_corner/dhahi-puri.jpg'
import misalPavImg from '@/assets/chaat_corner/misal-pav.avif'
import paniPuriImg from '@/assets/chaat_corner/pani-puri.jpeg'
import patticeImg from '@/assets/chaat_corner/pattice.jpeg'
import pavBhajiImg from '@/assets/chaat_corner/pav-bhaji.jpg'
import sevPuriImg from '@/assets/chaat_corner/sev-puri.png'
import sukhaPuriImg from '@/assets/chaat_corner/sukha-puri.jpeg'
import vadaPavImg from '@/assets/chaat_corner/vada-pav.jpeg'
import styles from './Gallery.module.scss'

const galleryImages = [
  { src: paniPuriImg, caption: 'Pani Puri', category: 'Chaats' },
  { src: sevPuriImg, caption: 'Sev Puri', category: 'Chaats' },
  { src: bhelPuriImg, caption: 'Sukha Bhel', category: 'Chaats' },
  { src: dahiPuriImg, caption: 'Dahi Puri', category: 'Chaats' },
  { src: sukhaPuriImg, caption: 'Papadi Chat', category: 'Snacks' },
  { src: patticeImg, caption: 'Ragda Pattice', category: 'Chaats' },
  { src: vadaPavImg, caption: 'Vada Pav', category: 'Snacks' },
  { src: pavBhajiImg, caption: 'Amul Butter Pav Bhaji', category: 'Pav Bhaji' },
  { src: misalPavImg, caption: 'Street Food Platter', category: 'Chef Special' },
]

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section id="gallery" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Gallery</p>
        <h2 className={styles.title}>A Taste, In Pictures</h2>
      </div>

      <div className={styles.grid}>
        {galleryImages.map((image, index) => (
          <button
            key={image.caption}
            type="button"
            className={styles.tile}
            onClick={() => setActiveIndex(index)}
            aria-label={`View larger image of ${image.caption}`}
          >
            <img src={image.src} alt={image.caption} className={styles.tileImage} loading="lazy" />
            <span className={styles.tileCaption}>{image.caption}</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-label={`${galleryImages[activeIndex].caption} enlarged`}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            aria-label="Close enlarged image"
            onClick={() => setActiveIndex(null)}
          >
            <X size={20} />
          </button>
          <img
            src={galleryImages[activeIndex].src}
            alt={galleryImages[activeIndex].caption}
            className={styles.lightboxImage}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
