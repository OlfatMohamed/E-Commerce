'use client';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useRef, useEffect, useState, useContext } from 'react'
import { createCashOrder, createCheckoutSession } from '@/app/cart/payment/order.action'
import { getUserCart } from '@/api/cart.services'
import { toast } from 'sonner';
import { CartContext } from '@/app/_Components/MySessionProvider/MySessionProvider';

export default function Payment() {

  const { updateCartCount } = useContext(CartContext);

  const cityInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const deatialsInput = useRef<HTMLInputElement>(null);

  const [cartId, setCartId] = useState<null | string>(null);

  async function handleGeetingUserCart() {
    const res = await getUserCart();
    setCartId(res.cartId);
  }

  useEffect(function () {
    handleGeetingUserCart();
  }, [])

  async function makeCashOrder() {
    const address = {
      details: deatialsInput.current?.value || '',
      phone: phoneInput.current?.value || '',
      city: cityInput.current?.value || '',
    }

    const isSuccessed = await createCashOrder(cartId || '', address);

    if (isSuccessed) {
      toast.success('Order created Successfully');
      updateCartCount(0);
    } else {
      toast.error('Error occurred while creating');
    }
  };

  async function makeOnlineOrder() {
    const address = {
      details: deatialsInput.current?.value || '',
      phone: phoneInput.current?.value || '',
      city: cityInput.current?.value || '',
    };

    const res = await createCheckoutSession(cartId || '', address);

    if (res === false) {
      toast.error("Error occurred while creating checkout session");
    } else {
      window.location.href = res; 
    }
  };

  return (
    <div className='w-1/2 mx-auto'>
      <div className="">
        <Label>City</Label>
        <Input ref={cityInput} />
      </div>

      <div className="">
        <Label>Phone</Label>
        <Input type='tel' ref={phoneInput} />
      </div>

      <div className="">
        <Label>Deatials</Label>
        <Input ref={deatialsInput} />
      </div>

      <Button onClick={makeCashOrder} className='cursor-pointer mt-3'>Make Cash Order</Button>
      <Button onClick={makeOnlineOrder} className='cursor-pointer mt-3'>Make Online Order</Button>
    </div>
  )
}
