'use client';

import React, { useContext } from 'react'
import { Button } from '@/components/ui/button';
import {removeItemFromCart} from '@/CartActions/addToCart.action'
import { toast } from 'sonner';
import { CartContext } from '../_Components/MySessionProvider/MySessionProvider';

export default function RemoveItemBtn({id}: {id: string}) {

   const {updateCartCount} =  useContext(CartContext);

async function handleRemoveItem(){
  const output =  await removeItemFromCart(id);

  if(output === null){
    toast.error("Could not removed item, pleace try again")
  }
  else{
    toast.success("product has removed successfully");
    updateCartCount(output);
  }

}


  return (
    <div>
      <Button onClick={handleRemoveItem}  variant={'destructive'} className='cursor-pointer w-full mt-3 bg-[#6ca15f]'>Remove</Button>
    </div>
  )
}
