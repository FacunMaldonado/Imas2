// src/components/Categories.jsx
const items = [
  { id: 'rostro', title: 'Rostro', img: 'https://picsum.photos/seed/rostro/400/300' },
  { id: 'ojos', title: 'Ojos', img: 'https://picsum.photos/seed/ojos/400/300' },
  { id: 'labios', title: 'Labios', img: 'https://picsum.photos/seed/labios/400/300' },
]

export default function Categories(){
  return (
    <div className="grid-categories">
      {items.map(c => (
        <a key={c.id} className="category-card" href="#shop">
          <img src={c.img} alt={c.title} loading="lazy" />
          <span>{c.title}</span>
        </a>
      ))}
    </div>
  )
}
