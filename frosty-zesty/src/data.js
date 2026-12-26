// Edit shop details here
export const shop = {
  whatsapp: '919787230381', // Prasanth
  instagram: 'https://instagram.com/frosty_zesty',
  address: 'MPK Complex, near Excel College, Muniyappan Kovil, Pallakkapalayam',
  hours: 'Opening hours: to be added',
}
const item = (name, img, text) => ({ name, img: `/images/${img}.jpg`, text })
export const flavours = [
  item('Belgian Chocolate', 'chocolate', 'Deep, rich cocoa in every spoon.'),
  item('Strawberry Bliss', 'strawberry', 'Sweet, bright and fruity.'),
  item('Vanilla Dream', 'vanilla', 'The soft, creamy classic.'),
  item('Mango Magic', 'mango', 'Summer in a scoop.'),
  item('Pistachio Delight', 'pistachio', 'Nutty, smooth and mellow.'),
  item('Cookies & Cream', 'cookies', 'Creamy with a chocolate crunch.'),
]
// Remove anything the shop does not sell
export const specials = [
  item('Falooda', 'falooda', 'Layers of rose, vermicelli, basil seeds and ice cream.'),
  item('Ice Cream Sundaes', 'sundae', 'Scoops, sauce and crunch.'),
  item('Thick Milkshakes', 'milkshake', 'Thick enough to slow your straw.'),
  item('Mojitos & Fresh Juice', 'mojito', 'Cold, zesty and refreshing.'),
  item('Waffles & Brownies', 'waffle', 'Warm bakes with a cold scoop.'),
  item('Golden Fries & Chicken', 'fries', 'Something hot and crisp on the side.'),
]
export const gallery = ['falooda', 'shop', 'sundae', 'mojito', 'milkshake', 'chocolate'].map(n => `/images/${n}.jpg`)
