import React from 'react'

export default function Reviews(){
  return (
    <section className="py-16 px-6 md:px-20 text-center" id="reviews">
      <h3 className="text-3xl font-bold mb-10">Отзывы</h3>
      <video controls className="mx-auto rounded-2xl shadow-lg w-full md:w-1/2">
        <source src="/images/IMG_6079.MOV" type="video/mp4" />
        Текущее видео-отзыв недоступен.
      </video>
    </section>
  )
}
