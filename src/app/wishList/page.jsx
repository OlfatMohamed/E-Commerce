
import React from 'react'
import TableWishlist from '@/app/_Components/TableWishlist/TableWishlist.tsx'

export default function Wishlistpage() {

  return (
    <>
    <div className='container mx-auto pt-25   w-[85%] '>
      
        <h2 className='text-center relative text-head font-medium Asimovian text-[#0d730d] text-[30px] mb-4 uppercase'>Your Wishlist</h2>
        <div className='min-h-[58.7vh] md:min-h-[51vh]'>
           <TableWishlist/>
        </div>
        
        </div>
    </>
  )
}