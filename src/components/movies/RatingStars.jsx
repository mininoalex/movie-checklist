import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa'

export default function RatingStars({ initial = 0, onChange, editable = true }){
  const [value, setValue] = useState(initial)
  const [hover, setHover] = useState(0)

  const handleClick = (v) => {
    if(!editable) return
    setValue(v)
    onChange && onChange(v)
  }

  return (
    <div className="flex items-center gap-2">
      {[1,2,3,4,5].map(i => (
        <button key={i} type="button" onClick={() => handleClick(i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)} className={`transition-transform ${editable ? 'hover:scale-110' : ''}`}>
          <FaStar className={`${(hover||value) >= i ? 'text-secondary' : 'text-textMuted'} text-2xl`} />
        </button>
      ))}
    </div>
  )
}
