import { photos, type Photo } from './images'

export type GalleryItem = {
  photo: Photo
  caption: string
  /** Bento placement: mobile 2-col (with crop ratio), md+ 12-col on fixed-height rows. */
  span: string
}

export const gallery: GalleryItem[] = [
  { photo: photos.bar, caption: 'Coffee bar', span: 'col-span-2 aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto' },
  { photo: photos.communal, caption: 'Meja panjang', span: 'aspect-[3/4] md:col-span-5 md:aspect-auto' },
  { photo: photos.reading, caption: 'Pojok baca', span: 'aspect-[3/4] md:col-span-5 md:aspect-auto' },
  { photo: photos.prep, caption: 'Slow preparation', span: 'aspect-[3/4] md:col-span-4 md:aspect-auto' },
  { photo: photos.interior, caption: 'Morning light', span: 'aspect-[3/4] md:col-span-4 md:aspect-auto' },
  { photo: photos.workspace, caption: 'Meja buat sore hari', span: 'col-span-2 aspect-[3/2] md:col-span-4 md:aspect-auto' },
]
