const baseUrl = import.meta.env.BASE_URL || '/'

export const resolveImage = (src) => {
  if (!src || /^(?:https?:)?\/\//i.test(src) || /^(?:data|blob):/i.test(src)) return src
  return `${baseUrl}${src.replace(/^\.?\//, '')}`
}

const localPhotos = {
  'photo-1512343879784-a960bf40e7f2': 'coastal-escape-assagao/assagao-1.jpeg',
  'photo-1599661046827-dacff0c0f09a': 'heritage-haven-jaipur/heritage-haven-1.jpeg',
  'photo-1519681393784-d120267933ba': 'hillside-haven/hillside-haven-1.jpeg',
  'photo-1600607687939-ce8a6c25118c': 'casa-aurelia/casa-aurelia-1.jpeg',
  'photo-1600607687920-4e2a09cf159d': 'coastal-escape-assagao/assagao-1.jpeg',
  'photo-1600210492486-724fe5c67fb0': 'urban-oasis/urban-oasis-1.jpeg',
  'photo-1600566753086-00f18fb6b3ea': 'coastal-escape-assagao/assagao-2.jpeg',
}

const photo = (id) => resolveImage(localPhotos[id] || 'cosy-casa/cosy-casa-1.jpeg')

export const properties = [
  {
    slug: 'cosy-casa', name: 'The Cosy Casa', location: 'Candolim, Goa', destination: 'Goa',
    beds: 1, baths: 1, guests: 2, type: '1 BHK', price: '₹6,999', rating: '4.98',
    image: './cosy-casa/cosy-casa-3.jpeg',
    description: 'Discover a cosy little escape where comfort meets simplicity. From warmly lit bedrooms to inviting living spaces and charming corners to unwind, every space is designed to make your stay feel easy, relaxed and homely.\n\nWhether you’re starting your morning slowly or settling in after a day exploring Goa, there’s always a comfortable corner waiting for you.',
    amenities: ['Chef on request', 'Garden courtyard', 'High-speed Wi-Fi', 'Daily housekeeping', 'Air conditioning'],
    highlights: ['A cosy, private 1-bedroom layout', 'Walkable village cafés and boutiques', 'Thoughtfully designed indoor–outdoor living'],
    images: [
      './cosy-casa/cosy-casa-3.jpeg',
      './cosy-casa/cosy-casa-2.jpeg',
      './cosy-casa/cosy-casa-4.jpeg',
      './cosy-casa/cosy-casa-1.jpeg',
      './cosy-casa/cosy-casa-5.jpeg',
      './cosy-casa/cosy-casa-6.jpeg',
    ],
  },
  {
    slug: 'quiet-palm', name: 'The Quiet Palm', location: 'Arpora, Goa', destination: 'Goa',
    beds: 2, baths: 2, guests: 4, type: '2 BHK', price: '₹11,999', rating: '4.95',
    image: './quiet-palm/quiet-palm-1.jpeg',
    description: 'Experience a comfortable and refreshing stay in Goa, where homely interiors meet a relaxed tropical atmosphere. This thoughtfully furnished space features a welcoming living area, a fully equipped kitchenette, a clean and spacious bathroom, and everything you need for a convenient stay.\n\nEnjoy slow mornings, unwind in the cozy living room, or take a refreshing dip in the lush green surroundings and swimming pool. With its warm interiors, subtle touches of greenery and peaceful setting, this space is perfect for guests looking to take a break from the everyday and enjoy Goa at their own pace.\n\nA little comfort, a little sunshine, and a whole lot of Goa.',
    amenities: ['Swimming pool', 'Outdoor dining', 'Fully equipped kitchen', 'Wi-Fi', 'Housekeeping', 'Parking'],
    highlights: ['Refreshing swimming pool in lush green surroundings', 'Warm, comfortable 2-BHK living', 'Easy access to river-side dining'],
    images: [
      './quiet-palm/quiet-palm-1.jpeg',
      './quiet-palm/quiet-palm-2.jpeg',
      './quiet-palm/quiet-palm-3.jpeg',
      './quiet-palm/quiet-palm-4.jpeg',
    ],
  },
  {
    slug: 'coastal-escape', name: 'The Coastal Escape', location: 'Assagao, Goa', destination: 'Goa',
    beds: 3, baths: 3, guests: 6, type: '3 BHK', price: '₹29,999', rating: '4.92',
    image: './coastal-escape-assagao/assagao-1.jpeg',
    description: 'A thoughtfully designed retreat in Goa, blending modern elegance with effortless comfort. Featuring sunlit living spaces, beautifully furnished bedrooms, a fully equipped kitchen and a private pool, this home is perfect for slow mornings, peaceful evenings and memorable getaways.',
    amenities: ['Private pool', 'Fully equipped kitchen', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Parking'],
    highlights: ['Private pool for slow afternoons', 'Three beautifully furnished bedrooms', 'Sunlit, modern indoor–outdoor living'],
    images: [
      './coastal-escape-assagao/assagao-1.jpeg',
      './coastal-escape-assagao/assagao-2.jpeg',
      './coastal-escape-assagao/assagao-3.jpeg',
      './coastal-escape-assagao/assagao-4.jpeg',
      './coastal-escape-assagao/assagao-5.jpeg',
      './coastal-escape-assagao/assagao-6.jpeg',
      './coastal-escape-assagao/assagao-7.jpeg',
      './coastal-escape-assagao/assagao-8.jpeg',
      './coastal-escape-assagao/assagao-9.jpeg',
    ],
  },
  {
    slug: 'banyan-retreat', name: 'The Banyan Retreat', location: 'Ashvem, Goa', destination: 'Goa',
    beds: 1, baths: 1, guests: 2, type: 'Studio apartment', price: '₹4,999', rating: '4.90',
    image: './ashvem-studio/ashvem-1.jpeg',
    description: 'A charming seaside studio in Ashvem, Goa, offering the perfect blend of coastal living and modern comfort. Thoughtfully designed with elegant interiors, a cosy atmosphere and a relaxed beachside vibe, it’s the ideal escape for slow mornings, sunset strolls and a peaceful Goan getaway.',
    amenities: ['Kitchen', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Parking', 'Beach nearby'],
    highlights: ['A cosy, thoughtfully designed studio', 'Close to Ashvem’s beach and sunset walks', 'Relaxed, modern coastal interiors'],
    images: [
      './ashvem-studio/ashvem-1.jpeg',
      './ashvem-studio/ashvem-2.jpeg',
      './ashvem-studio/ashvem-3.jpeg',
      './ashvem-studio/ashvem-4.jpeg',
      './ashvem-studio/ashvem-5.jpeg',
      './ashvem-studio/ashvem-6.jpeg',
      './ashvem-studio/ashvem-7.jpeg',
      './ashvem-studio/assagao-8.jpeg',
      './ashvem-studio/assagao-9.jpeg',
    ],
  },
  {
    slug: 'palm-studio', name: 'The Palm Studio', location: 'Ashvem, Goa', destination: 'Goa',
    beds: 1, baths: 1, guests: 2, type: 'Studio apartment', price: '₹4,999', rating: '4.90',
    image: './palm-studio/palm-studio-1.jpeg',
    description: 'Experience a perfect blend of comfort, elegance and modern living in this beautifully designed studio in Goa. Featuring warm wooden interiors, a spacious and cosy bedroom, contemporary furnishings and a luxurious bathtub, the space is thoughtfully designed to make your stay relaxing and memorable. Whether you’re unwinding after a day at the beach or enjoying a quiet evening indoors, this studio offers the perfect setting for a peaceful Goan getaway.',
    amenities: ['Kitchen', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Parking', 'Beach nearby'],
    highlights: ['Warm wooden interiors', 'Cosy bedroom with modern furnishings', 'Luxurious bathtub for relaxed evenings'],
    images: [
      './palm-studio/palm-studio-1.jpeg',
      './palm-studio/palm-studio-2.jpeg',
      './palm-studio/palm-studio-3.jpeg',
      './palm-studio/palm-studio-4.jpeg',
      './palm-studio/palm-studio-5.jpeg',
      './palm-studio/palm-studio-6.jpeg',
    ],
  },
  {
    slug: 'casa-aurelia', name: 'Casa Aurelia', location: 'Assagao, Goa', destination: 'Goa',
    beds: 3, baths: 3, guests: 6, type: '3 BHK', price: '₹18,999', rating: '4.96',
    image: './casa-aurelia/casa-aurelia-1.jpeg',
    description: 'Step into a charming Goan retreat where timeless architecture meets warm, vintage elegance. Thoughtfully designed with rich wooden interiors, beautiful statement furnishings, soft ambient lighting and touches of floral charm, this home offers a truly inviting atmosphere.\n\nThe spacious living and dining area creates the perfect setting for slow mornings, shared meals and relaxed evenings, while the beautifully styled bedroom offers a cosy escape with its classic wooden furniture and soothing warm tones. Surrounded by lush greenery and filled with natural light, every corner of this home carries a sense of comfort, character and understated luxury.\n\nA little old-world charm, a little tropical magic – your perfect Goan getaway.',
    amenities: ['Private pool', 'Fully equipped kitchen', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Parking'],
    highlights: ['Vintage-inspired wooden interiors', 'Spacious living and dining areas', 'Lush greenery and natural light'],
    images: [
      './casa-aurelia/casa-aurelia-1.jpeg',
      './casa-aurelia/casa-aurelia-2.jpeg',
      './casa-aurelia/casa-aurelia-3.jpeg',
      './casa-aurelia/casa-aurelia-4.jpeg',
      './casa-aurelia/casa-aurelia-5.jpeg',
      './casa-aurelia/casa-aurelia-6.jpeg',
    ],
  },
  {
    slug: 'heritage-haven', name: 'Heritage Haven', location: 'Malviya Nagar, Jaipur', destination: 'Jaipur',
    beds: 2, baths: 2, guests: 4, type: '2 BHK', price: '₹7,999', rating: '4.97',
    image: './heritage-haven-jaipur/heritage-haven-1.jpeg',
    description: 'Discover a thoughtfully designed Jaipur retreat where contemporary comfort meets the beauty of traditional Indian artistry. Featuring soothing forest-green accents, warm wooden furnishings, delicate floral patterns and beautiful Rajasthani-inspired wall murals, this home celebrates culture through a modern lens.\n\nThe inviting living area is perfect for unwinding, while the beautifully styled bedrooms offer a peaceful and comfortable escape. Every space is thoughtfully curated with earthy details, handcrafted-inspired decor and a refreshing touch of greenery.\n\nWhether you’re visiting Jaipur to explore its royal heritage or simply looking for a relaxing getaway, this home offers a cosy stay filled with character, warmth and a little touch of Rajasthan.',
    amenities: ['Breakfast on request', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Local guide', 'Parking'],
    highlights: ['Forest-green and Rajasthani-inspired interiors', 'Handcrafted-inspired decor', 'Warm, comfortable 2-BHK living'],
    images: [
      './heritage-haven-jaipur/heritage-haven-1.jpeg',
      './heritage-haven-jaipur/heritage-haven-2.jpeg',
      './heritage-haven-jaipur/heritage-haven-3.jpeg',
      './heritage-haven-jaipur/heritage-haven-4.jpeg',
      './heritage-haven-jaipur/heritage-haven-5.jpeg',
      './heritage-haven-jaipur/heritage-haven-6.jpeg',
    ],
  },
  {
    slug: 'urban-oasis', name: 'The Urban Oasis', location: 'Malviya Nagar, Jaipur', destination: 'Jaipur',
    beds: 1, baths: 1, guests: 2, type: '1 BHK', price: '₹2,599', rating: '4.93',
    image: './urban-oasis/urban-oasis-1.jpeg',
    description: 'A cosy, thoughtfully styled escape in Jaipur, blending bohemian charm with contemporary comfort. Featuring warm wooden furnishings, artistic celestial accents, ambient lighting and earthy details, this space has a relaxed personality that makes you feel right at home.\n\nThe spacious bedroom offers a comfortable setting to unwind, while the intimate dining corner and carefully curated decor add to the property’s unique charm. From the beautiful moon-and-sun wall tapestry to the soft textures and subtle greenery, every corner brings its own touch of character.\n\nPerfect for a laid-back Jaipur getaway, this is a space to slow down, recharge and enjoy the city’s charm at your own pace.',
    amenities: ['Kitchen', 'Wi-Fi', 'Air conditioning', 'Housekeeping', 'Parking', 'Local guide'],
    highlights: ['Bohemian celestial decor', 'Cosy bedroom with warm wooden furnishings', 'Intimate dining corner and ambient lighting'],
    images: [
      './urban-oasis/urban-oasis-1.jpeg',
      './urban-oasis/urban-oasis-2.jpeg',
      './urban-oasis/urban-oasis-3.jpeg',
      './urban-oasis/urban-oasis-4.jpeg',
      './urban-oasis/urban-oasis-5.jpeg',
    ],
  },
  {
    slug: 'hillside-haven', name: 'Hillside Haven', location: 'Near Mall Road, Mussoorie', destination: 'Mussoorie',
    beds: 5, baths: 5, guests: 10, type: '5 BHK', price: '₹24,999', rating: '4.99',
    image: './hillside-haven/hillside-haven-1.jpeg',
    description: 'Escape to the peaceful hills of Mussoorie in this beautifully designed mountain stay, surrounded by lush greenery and breathtaking valley views. Featuring warm wooden interiors, spacious bedrooms, cosy seating areas and large windows that bring the outdoors in, this retreat offers the perfect blend of comfort and nature.\n\nStep out onto the private balcony, enjoy the fresh mountain air, take in the scenic views and unwind away from the city’s hustle. Whether it’s a relaxing getaway, a family vacation or a peaceful escape with friends, this stay makes every moment special.',
    amenities: ['Valley-view balcony', 'Fully equipped kitchen', 'Wi-Fi', 'Heating', 'Housekeeping', 'Parking'],
    highlights: ['Breathtaking valley and mountain views', 'Warm wooden interiors and spacious bedrooms', 'Private balcony for fresh mountain air'],
    images: [
      './hillside-haven/hillside-haven-1.jpeg',
      './hillside-haven/hillside-haven-2.jpeg',
      './hillside-haven/hillside-haven-3.jpeg',
      './hillside-haven/hillside-haven-4.jpeg',
      './hillside-haven/hillside-haven-5.jpeg',
      './hillside-haven/hillside-haven-6.jpeg',
      './hillside-haven/hillside-haven-7.jpeg',
      './hillside-haven/hillside-haven-8.jpeg',
      './hillside-haven/hillside-haven-9.jpeg',
      './hillside-haven/hillside-haven-10.jpeg',
    ],
  },
]

export const destinations = [
  { name: 'Goa', title: 'Sun, Sea & Serenity', copy: 'A little salt in the air, a slower pace and a home that feels entirely your own.', image: photo('photo-1512343879784-a960bf40e7f2', 1800), slug: 'goa' },
  { name: 'Jaipur', title: 'Royal Comfort, Modern Living', copy: 'Discover the Pink City’s rich heritage from a thoughtfully curated home.', image: photo('photo-1599661046827-dacff0c0f09a', 1800), slug: 'jaipur' },
  { name: 'Mussoorie', title: 'A Little Closer to the Clouds', copy: 'Fresh mountain air, pine-scented walks and space to simply be.', image: photo('photo-1519681393784-d120267933ba', 1800), slug: 'mussoorie' },
]

properties.forEach((property) => {
  property.image = resolveImage(property.image)
  property.images = property.images.map(resolveImage)
})

export { photo }
