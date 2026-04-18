import React from 'react'
import { Button } from './ui/button'

export default function Navbar() {
  return (
    <nav className='w-full'>
      <div className='w-full p-5 flex items-center gap-150 justify-between'>
        <div className='w-200'>
            <img src="/logo1.webp" alt="mon logo" className='object-cover w-50 h-50' />
        </div>
        <div className='w-full flex gap-20'>
            <Button className='bg-green-900'>Nous Contacter</Button>
            <Button className='bg-green-900'>En Savoir plus</Button>
        </div>
      </div>
    </nav>
  )
}
