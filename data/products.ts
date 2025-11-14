// data/products.ts

export const products = [
  {
    id: 1,
    name: 'Premium Cat Food',
    price: 25.99,
    description: 'Makanan lengkap dan seimbang untuk anak kucing. Mendukung pertumbuhan dan sistem kekebalan tubuh.',
    image: require('../assets/images/Cute Cats.jpeg'), // Ganti dengan path gambar Anda
    category: 'Food',
  },
  {
    id: 2,
    name: 'Squeaky Dog Toy',
    price: 9.99,
    description: 'Mainan anjing yang tahan lama dengan suara memekik untuk menjaga anjing tetap aktif dan terhibur.',
    image: require('../assets/images/dogFood.jpeg'),
    category: 'Accessories',
  },
  {
    id: 3,
    name: 'Cozy Pet Bed',
    price: 45.00,
    description: 'Tempat tidur super lembut berbentuk sarang kucing, memberikan kenyamanan maksimal.',
    image: require('../assets/images/cozypetbed.jpeg'),
    category: 'Furniture',
  },
  {
    id: 4,
    name: 'Leash and Collar Set',
    price: 19.99,
    description: 'Set tali dan kalung anjing beludru mewah berwarna marun. Tahan kuat dan bergaya.',
    image: require('../assets/images/leashandcoller.jpeg'),
    category: 'Accessories',
  },
];