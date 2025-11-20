import React from 'react'

export default function Contact(){
  const wa = 'https://wa.me/79586278864'
  return (
    <section className="py-16 px-6 md:px-20 text-center" id="contacts">
      <h3 className="text-3xl font-bold mb-6">Заказать обратный звонок</h3>
      <p className="text-lg text-gray-700 mb-6">Если с вами не свяжутся в течение часа, получите скидку 10% на ваше мероприятие!</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <input type="text" placeholder="Ваше имя" className="border p-3 rounded-xl w-full md:w-1/4" />
        <input type="tel" placeholder="Телефон" className="border p-3 rounded-xl w-full md:w-1/4" />
        <a href={wa} target="_blank" rel="noreferrer" className="bg-yellow-400 px-5 py-3 rounded-xl">Отправить</a>
      </div>
    </section>
  )
}
