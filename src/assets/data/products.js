import laptop from '../images/laptop.webp'
import headphones from '../images/headphones.webp'
import iphone from '../images/iphone.webp'
import keyboard from '../images/keyboard.webp'
import mouse from '../images/mouse.jpg'
import speaker from '../images/speaker.jfif'
import tablet from '../images/tablet.jpg'
import watch from '../images/watch.webp'
const products = [

  {
    id: 1,
    title: "Dell Laptop",
    price: 800,
    image: laptop,
    description: "High performance Dell laptop with 16GB RAM and 512GB SSD.",
    category: "Electronics",
    rating: 4.5
  },

  {
    id: 2,
    title: "iPhone 13",
    price: 999,
    image: iphone,
    description: "Apple iPhone 13 with powerful A15 Bionic chip.",
    category: "Mobile",
    rating: 4.8
  },

  {
    id: 3,
    title: "Wireless Headphones",
    price: 120,
    image: headphones,
    description: "Noise cancelling wireless headphones.",
    category: "Accessories",
    rating: 4.3
  },

  {
    id: 4,
    title: "Smart Watch",
    price: 150,
    image: watch,
    description: "Smartwatch with heart rate monitor.",
    category: "Accessories",
    rating: 4.4
  },

  {
    id: 5,
    title: "Gaming Mouse",
    price: 50,
    image: mouse,
    description: "RGB gaming mouse with high precision sensor.",
    category: "Electronics",
    rating: 4.2
  },

  {
    id: 6,
    title: "Mechanical Keyboard",
    price: 90,
    image: keyboard,
    description: "Mechanical keyboard with backlight.",
    category: "Electronics",
    rating: 4.6
  },

  {
    id: 7,
    title: "Samsung Tablet",
    price: 400,
    image: tablet,
    description: "Samsung tablet for productivity and entertainment.",
    category: "Mobile",
    rating: 4.5
  },

  {
    id: 8,
    title: "Bluetooth Speaker",
    price: 70,
    image: speaker,
    description: "Portable bluetooth speaker with deep bass.",
    category: "Accessories",
    rating: 4.4
  }

]

export default products