// Seeds sample restaurants (admin users) with menu items. Safe to re-run: skips existing records.
// Usage: node seed.js
const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config({ path: './config.env' });
const User = require('./models/user.model');
const Menu = require('./models/menu.model');

const owner = {
  username: 'Demo Owner',
  email: 'owner@spicegarden.test',
  phone: '9876543210',
  role: 'admin',
  password: 'SpiceGarden@123',
  passwordConfirm: 'SpiceGarden@123',
  restroName: 'Spice Garden',
  restroAddress: '12 MG Road, Bengaluru',
};

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

const items = [
  {
    name: 'Paneer Tikka',
    description: 'Cottage cheese cubes marinated in spiced yogurt, grilled in a tandoor.',
    price: 249,
    category: 'appetizer',
    preparationTime: 15,
    stock: 30,
    isSpecial: true,
    image: img('photo-1567188040759-fb8a883dc6d8'),
    ingredients: ['paneer', 'yogurt', 'capsicum', 'onion', 'spices'],
    variants: [
      { name: 'Half', price: 149, stock: 20 },
      { name: 'Full', price: 249, stock: 30 },
    ],
  },
  {
    name: 'Butter Chicken',
    description: 'Tender chicken in a rich, creamy tomato and butter gravy.',
    price: 349,
    category: 'main course',
    preparationTime: 25,
    stock: 25,
    isSpecial: true,
    discount: 10,
    image: img('photo-1603894584373-5ac82b2ae398'),
    ingredients: ['chicken', 'butter', 'tomato', 'cream', 'spices'],
    variants: [
      { name: 'Half', price: 219, stock: 15 },
      { name: 'Full', price: 349, stock: 25 },
    ],
  },
  {
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice slow-cooked with seasonal vegetables and saffron.',
    price: 229,
    category: 'main course',
    preparationTime: 20,
    stock: 40,
    image: img('photo-1563379091339-03b21ab4a4f8'),
    ingredients: ['basmati rice', 'vegetables', 'saffron', 'mint'],
    variants: [{ name: 'Regular', price: 229, stock: 40 }],
  },
  {
    name: 'Dal Makhani',
    description: 'Black lentils simmered overnight with butter and cream.',
    price: 199,
    category: 'vegetable',
    preparationTime: 15,
    stock: 35,
    image: img('photo-1546833999-b9f581a1996d'),
    ingredients: ['black lentils', 'kidney beans', 'butter', 'cream'],
    variants: [{ name: 'Regular', price: 199, stock: 35 }],
  },
  {
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes and peas.',
    price: 49,
    category: 'snacks',
    preparationTime: 10,
    stock: 60,
    image: img('photo-1601050690597-df0568f70950'),
    ingredients: ['flour', 'potato', 'peas', 'spices'],
    variants: [
      { name: '1 pc', price: 25, stock: 60 },
      { name: '2 pcs', price: 49, stock: 60 },
    ],
  },
  {
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in rose-cardamom sugar syrup.',
    price: 99,
    category: 'dessert',
    preparationTime: 5,
    stock: 50,
    image: img('photo-1666190092159-3171cf0fbb12'),
    ingredients: ['khoya', 'sugar', 'cardamom', 'rose water'],
    variants: [{ name: '2 pcs', price: 99, stock: 50 }],
  },
  {
    name: 'Mango Lassi',
    description: 'Chilled yogurt drink blended with ripe Alphonso mango.',
    price: 119,
    category: 'beverages',
    preparationTime: 5,
    stock: 45,
    image: img('photo-1571006682881-75a8bd1d5f1f'),
    ingredients: ['yogurt', 'mango', 'sugar'],
    variants: [
      { name: 'Regular', price: 119, stock: 45 },
      { name: 'Large', price: 159, stock: 30 },
    ],
  },
];

const mk = (name, description, price, category, prep, stock, image, ingredients, variants, isSpecial) => ({
  name, description, price, category, preparationTime: prep, stock, image, ingredients,
  variants: variants || [{ name: 'Regular', price, stock }],
  ...(isSpecial ? { isSpecial: true } : {}),
});

const pizzaItems = [
  mk('Margherita Pizza', 'Classic tomato, fresh mozzarella and basil on a thin crust.', 299, 'pizza', 20, 40, img('photo-1513104890138-7c749659a591'), ['dough', 'tomato', 'mozzarella', 'basil'], [{ name: 'Medium', price: 299, stock: 25 }, { name: 'Large', price: 449, stock: 20 }], true),
  mk('Farmhouse Pizza', 'Loaded with capsicum, onion, mushroom and sweet corn.', 349, 'pizza', 22, 35, img('photo-1565299624946-b28f40a0ae38'), ['dough', 'mushroom', 'capsicum', 'corn', 'cheese'], [{ name: 'Medium', price: 349, stock: 20 }, { name: 'Large', price: 499, stock: 15 }]),
  mk('Garlic Bread', 'Toasted baguette with garlic butter and herbs.', 129, 'appetizer', 10, 50, img('photo-1567188040759-fb8a883dc6d8'), ['bread', 'garlic', 'butter', 'herbs']),
  mk('Veg Burger', 'Crispy veggie patty with lettuce, tomato and house sauce.', 159, 'burger', 12, 45, img('photo-1568901346375-23c9450c58cd'), ['bun', 'veg patty', 'lettuce', 'tomato']),
  mk('French Fries', 'Golden salted fries with peri-peri seasoning.', 99, 'snacks', 8, 60, img('photo-1601050690597-df0568f70950'), ['potato', 'salt', 'peri-peri']),
  mk('Cold Coffee', 'Thick cold coffee blended with ice cream.', 139, 'beverages', 5, 40, img('photo-1571006682881-75a8bd1d5f1f'), ['coffee', 'milk', 'ice cream']),
];

const southItems = [
  mk('Masala Dosa', 'Crisp rice crepe filled with spiced potato, with sambar and chutneys.', 129, 'main course', 12, 50, img('photo-1546833999-b9f581a1996d'), ['rice batter', 'potato', 'sambar', 'chutney'], null, true),
  mk('Idli Sambar', 'Soft steamed rice cakes served with sambar and coconut chutney.', 89, 'snacks', 8, 60, img('photo-1601050690597-df0568f70950'), ['rice', 'urad dal', 'sambar'], [{ name: '2 pcs', price: 89, stock: 30 }, { name: '4 pcs', price: 149, stock: 30 }]),
  mk('Medu Vada', 'Crispy lentil doughnuts, served hot.', 79, 'snacks', 10, 50, img('photo-1601050690597-df0568f70950'), ['urad dal', 'curry leaves', 'pepper']),
  mk('Hyderabadi Veg Biryani', 'Fragrant basmati rice layered with vegetables and saffron.', 229, 'main course', 25, 30, img('photo-1563379091339-03b21ab4a4f8'), ['basmati', 'vegetables', 'saffron', 'spices'], [{ name: 'Half', price: 149, stock: 15 }, { name: 'Full', price: 229, stock: 15 }]),
  mk('Filter Coffee', 'Traditional South Indian decoction coffee.', 49, 'beverages', 5, 80, img('photo-1571006682881-75a8bd1d5f1f'), ['coffee', 'milk', 'sugar']),
  mk('Payasam', 'Warm vermicelli kheer with cardamom and nuts.', 99, 'dessert', 8, 35, img('photo-1666190092159-3171cf0fbb12'), ['vermicelli', 'milk', 'cardamom', 'nuts']),
];

const restaurants = [
  { owner, items },
  {
    owner: { username: 'Pizza Owner', email: 'owner@pizzahub.test', phone: '9876500001', role: 'admin', password: 'PizzaHub@123', passwordConfirm: 'PizzaHub@123', restroName: 'Pizza Hub', restroAddress: '45 Park Street, Kolkata' },
    items: pizzaItems,
  },
  {
    owner: { username: 'South Owner', email: 'owner@southexpress.test', phone: '9876500002', role: 'admin', password: 'SouthExpress@123', passwordConfirm: 'SouthExpress@123', restroName: 'South Express', restroAddress: '8 Anna Salai, Chennai' },
    items: southItems,
  },
];

(async () => {
  await mongoose.connect(process.env.DATABASE_REMOTE);

  for (const r of restaurants) {
    let user = await User.findOne({ email: r.owner.email });
    if (!user) user = await User.create(r.owner);

    for (const item of r.items) {
      const exists = await Menu.findOne({ name: item.name, owner: user._id });
      if (!exists) await Menu.create({ ...item, owner: user._id });
    }

    const count = await Menu.countDocuments({ owner: user._id });
    console.log(`Restaurant "${user.restroName}" (${user._id}) ${user.email} has ${count} menu items`);
  }
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
