const sampleProperties = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: `2 BHK Apartment ${i + 1}`,
  city: ['Delhi', 'Gurgaon', 'Noida', 'Mumbai'][i % 4],
  price: `${8 + i}k / month`,
  img: `https://picsum.photos/seed/prop${i + 1}/600/400`
}));

export default sampleProperties;
