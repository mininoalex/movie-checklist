import React from 'react'

export default function Modal({ open, onClose, children, title }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative bg-bgMid rounded-lg shadow-lg w-full max-w-md p-4">
        {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
        <div>{children}</div>
      </div>
    </div>
  )
}
