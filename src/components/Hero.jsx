import React from 'react'

export default function Hero(){
  const wa = 'https://wa.me/79586278864?text=' + encodeURIComponent('Здравствуйте, Алишер! Хочу провести мероприятие.')
  return (
    <section className="relative h-screen flex items-center justify-center text-center">
      <div className="absolute inset-0">
        <img src="/images/IMG_4060.JPG" alt="фон" className="w-full h-full object-cover filter blur-[6px] brightness-90" />
        <div className="absolute inset-0 bg-white/40"></div>
      </div>

      <div className="relative z-10 p-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold font-benz text-black">Ваш ведущий Алишер Каримов</h1>
        <p className="mt-4 text-lg text-gray-800">Создаю атмосферу праздника, которую вы запомните</p>
        <div className="mt-6 flex gap-3 justify-center">
          <a href="#contacts" className="bg-yellow-400 text-black px-5 py-3 rounded-md font-semibold">Заказать звонок</a>
          <a href={wa} target="_blank" rel="noreferrer" className="bg-green-500 text-white px-5 py-3 rounded-md font-semibold">Написать в WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
