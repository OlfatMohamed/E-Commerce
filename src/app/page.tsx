import React from 'react';
import MainSlider from './_Components/MainSlider/MainSlider';
import CategorySlider from './_Components/CategorySlider/CategorySlider';
import AllProducts from './_Components/AllProducts/AllProducts';


export default function page() {
  return ( <>
      <MainSlider />
      <CategorySlider />
      <AllProducts />
    </>
  )
}
