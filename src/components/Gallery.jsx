import React, { useState, useEffect } from 'react'

export default function Gallery(){
  const photos = ['/images/IMG_1441.JPG','/images/IMG_1448.JPG','/images/IMG_1611 2.JPG']
  const [index, setIndex] = useState(0)

  useEffect(()=> {
    const t = setInterval(()=> setIndex(i => (i+1)%photos.length), 4000)
    return () => clearInterval(t)
  },[])

  return (
    <section className="py-16 bg-gray-100 px-6 md:px-20 text-center" id="gallery">
      <h3 className="text-3xl font-bold mb-10">Фотогалерея</h3>
      <div className="relative max-w-3xl mx-auto overflow-hidden rounded-2xl">
        <img src={photos[index]} alt="Фото" className="w-full h-[500px] object-cover rounded-2xl shadow-lg" />
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <button onClick={()=> setIndex((index-1+photos.length)%photos.length)} className="bg-white/80 p-2 rounded-full">‹</button>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <button onClick={()=> setIndex((index+1)%photos.length)} className="bg-white/80 p-2 rounded-full">›</button>
        </div>
      </div>
    </section>
  )
}
