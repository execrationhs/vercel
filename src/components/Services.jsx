import React from 'react'

export default function Services(){
  const items = [
    { title: 'Свадьбы', text: 'Весело, стильно и с уважением к вашим гостям.' },
    { title: 'Корпоративы', text: 'То мероприятие, которое ещё долго будут вспоминать в вашем офисе.' },
    { title: 'Юбилеи', text: 'С трепетным вниманием к имениннику и гостям торжества.' }
  ]

  return (
    <section className="py-16 bg-gray-100 px-6 md:px-20 text-center" id="services">
      <h3 className="text-3xl font-bold mb-10">Услуги и преимущества</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it,i)=>(
          <div key={i} className="p-6 bg-white rounded-lg shadow-lg">
            <h4 className="text-2xl font-semibold">{it.title}</h4>
            <p className="mt-2 text-gray-600">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
