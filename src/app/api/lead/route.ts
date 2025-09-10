// src/app/api/lead/route.ts
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, phone, site } = body

    if (!name || !phone || !site) {
      return NextResponse.json({ error: 'Не все данные указаны' }, { status: 400 })
    }

    // Теги по сайту
    let tags: string[] = []
    if (site === 'merhatjewelry.com') tags.push('Обручалки')
    if (site === 'desire.merhatjewelry.com') tags.push('Desire')
    if (site === 'imperial.merhatjewelry.com') tags.push('Imperial')
    if (site === 'rings.merhatjewelry.com') tags.push('Rings')

    // Запрос в amoCRM
    const response = await fetch('https://your-company.amocrm.ru/api/v4/leads', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AMOCRM_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: `Лид с сайта ${site}: ${name}`,
        custom_fields_values: [
          {
            field_id: 123456, // ID поля "Телефон" в amoCRM
            values: [{ value: phone }]
          }
        ],
        tags: tags
      })
    })

    const data = await response.json()
    return NextResponse.json(data, { status: response.ok ? 200 : 500 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
  }
}
