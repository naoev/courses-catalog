import React from 'react'
import Card from './Card'
import Image1 from '../assets/java_logo.png'
import Image2 from '../assets/Python-logo-notext.svg.png'
import Image3 from '../assets/java_logo.png'


const cards=[
    {
        id:1,
        title: 'Curso de C',
        image: Image1,
        instructor: 'Benito Samuel Lopez',
        price: '$1200 mxn',
        url: 'https://www.google.com'
    },
    {
        id:2,
        title: 'Curso de Python',
        image: Image2,
        instructor: 'Dra. Angelica Nuñez',
        price: '$1100 mxn',
        url: 'https://www.uaemex.mx/'
    },
    {
        id:3,
        title: 'Curso de Java',
        image: Image3,
        instructor: 'Mtro. Victor De la O',
        price: '$1500 mxn',
        url: 'https://www.terra.com.mx'
    },

]

export default function Cards() {
    console.log(cards)
   return (
     <div className='container d-flex justify-content-center align-items-center h-100'>
    <div className='row'>
      {
        cards.map(c => (
          <div className='col-md-4' key={cards.id}>
            <Card
            key={c.id}
            id={c.id}
            title={c.title}
            image={c.image}
            instructor={c.instructor} 
            price ={c.price}
            url = {c.url}/>
            </div>
    ))
  }
</div>
</div>
  )
}