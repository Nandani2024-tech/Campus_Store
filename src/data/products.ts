export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '1',
    name: 'Grid-Ruled Engineering Lab and Lecture Spiral Notebook Bundle with Perforated Margins',
    price: 199,
    quantity: 'Pack of 3',
    image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Fine-Tip Pastel Highlighter and Marker Kit',
    price: 129,
    quantity: 'Pack of 6',
    image: 'https://images.unsplash.com/photo-1561117089-3fb7c944887f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p3',
    categoryId: '2',
    name: 'Dark Chocolate Oat Energy Cookies',
    price: 95,
    quantity: '180 g Pack',
    image: 'https://images.unsplash.com/photo-1549044465-f70fb3d86873?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p4',
    categoryId: '2',
    name: 'Roasted Almond and Peanut Study Crunch Bar',
    price: 145,
    quantity: 'Pack of 4',
    image: 'https://images.unsplash.com/photo-1531172669465-5cea2a84f2c2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p5',
    categoryId: '3',
    name: 'Water-Resistant Campus Backpack with Padded Laptop Sleeve and Cable Organizer',
    price: 899,
    quantity: '15.6 inch',
    image: 'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p6',
    categoryId: '3',
    name: 'Wireless Over-Ear Study Headphones',
    price: 1499,
    quantity: '1 Unit',
    image: 'https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p7',
    categoryId: '4',
    name: 'Double-Wall Insulated Steel Flask',
    price: 549,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1596463242427-24344d737bf2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p8',
    categoryId: '4',
    name: 'Leak-Proof Stainless Study Bottle',
    price: 349,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1605539582747-ce302b9afca2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p9',
    categoryId: '5',
    name: 'Adjustable Warm LED Study Desk Lamp',
    price: 799,
    quantity: '1 Unit',
    image: 'https://images.unsplash.com/photo-1587386241957-300248e4ff27?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p10',
    categoryId: '5',
    name: 'Minimalist Wooden Desk Setup Lamp',
    price: 649,
    quantity: '1 Unit',
    image: 'https://images.unsplash.com/photo-1564540574859-0dfb63985953?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p11',
    categoryId: '6',
    name: 'North Block Fleece Pullover Hoodie',
    price: 1199,
    quantity: '1 Hoodie',
    image: 'https://images.unsplash.com/photo-1553816148-96c1c42de6d8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p12',
    categoryId: '6',
    name: 'Heavyweight Cotton Campus Crewneck Tee',
    price: 599,
    quantity: '1 T-Shirt',
    image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=600&q=80',
  },
];
