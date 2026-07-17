import coffee from "../assets/coffee.png";
import lamp from "../assets/lamp.png";
import mouse from "../assets/mouse.png";
import speaker from "../assets/speaker.png";
import yogaMat from "../assets/yogaMat.png";

const initialProducts = [
  {
    id: 1,
    product_name: "Wireless Mouse",
    category: "Electronics",
    price: 2599,
    image: mouse,
    quantity: 0,
  },
  {
    id: 2,
    product_name: "Yoga Mat",
    category: "Sports",
    price: 1550,
    image: yogaMat,
    quantity: 0,
  },
  {
    id: 3,
    product_name: "Coffee Maker",
    category: "Home Appliances",
    price: 8900,
    image: coffee,
    quantity: 0,
  },
  {
    id: 4,
    product_name: "Bluetooth Speaker",
    category: "Audio",
    price: 4575,
    image: speaker,
    quantity: 0,
  },
  {
    id: 5,
    product_name: "Desk Lamp",
    category: "Furniture",
    price: 3020,
    image: lamp,
    quantity: 0,
  },
];

export default initialProducts;
