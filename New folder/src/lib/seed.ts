import { db } from "./db"
import images from "./images.json"

type SeedItem = {
  name: string
  description: string
  price: number
  category: "snacks" | "sweets" | "cakes" | "drinks"
  image: string
  veg?: boolean
  bestSeller?: boolean
  todaysSpecial?: boolean
  newArrival?: boolean
  discount?: number
  rating?: number
}

const items: SeedItem[] = [
  // ---- Samosa & Snacks ----
  { name: "Samosa", description: "Crispy golden pastry stuffed with spiced potato & peas. Served with tangy chutney.", price: 20, category: "snacks", image: images.samosa, bestSeller: true, todaysSpecial: true, rating: 4.9 },
  { name: "Paneer Samosa", description: "Flaky samosa filled with marinated paneer & cashews. A rich indulgence.", price: 35, category: "snacks", image: images.paneerSamosa, newArrival: true, rating: 4.7 },
  { name: "Kachori", description: "Puffed, flaky kachori with a spiced lentil filling. A Rajasthani classic.", price: 25, category: "snacks", image: images.kachori, rating: 4.6 },
  { name: "Bread Pakora", description: "Thick bread slices stuffed with potato, dipped in gram flour & deep-fried.", price: 30, category: "snacks", image: images.breadPakora, rating: 4.5 },
  { name: "Aloo Tikki", description: "Crispy potato patties topped with curd, chutneys & crunchy sev.", price: 40, category: "snacks", image: images.alooTikki, bestSeller: true, rating: 4.8 },

  // ---- Indian Sweets ----
  { name: "Gulab Jamun", description: "Soft milk dumplings soaked in warm rose-cardamom syrup. Melt-in-mouth bliss.", price: 60, category: "sweets", image: images.gulabJamun, bestSeller: true, todaysSpecial: true, rating: 5.0 },
  { name: "Rasgulla", description: "Spongy chenna balls bobbing in light sugar syrup. Authentic Bengali recipe.", price: 65, category: "sweets", image: images.rasgulla, rating: 4.8 },
  { name: "Rasmalai", description: "Creamy saffron milk soaked cottage cheese discs, garnished with pistachio.", price: 75, category: "sweets", image: images.rasmalai, bestSeller: true, rating: 4.9 },
  { name: "Jalebi", description: "Spirals of fermented batter fried crisp & dunked in saffron syrup. Hot & juicy.", price: 50, category: "sweets", image: images.jalebi, todaysSpecial: true, rating: 4.8 },
  { name: "Motichoor Ladoo", description: "Tiny gram-flour pearls bound with ghee & cardamom. Festive favourite.", price: 55, category: "sweets", image: images.motichoorLadoo, rating: 4.7 },
  { name: "Kaju Katli", description: "Diamonds of cashew & sugar topped with edible silver leaf. Premium delight.", price: 120, category: "sweets", image: images.kajuKatli, bestSeller: true, rating: 4.9 },
  { name: "Milk Cake", description: "Granular caramelised milk fudge with a rich, grainy texture.", price: 90, category: "sweets", image: images.milkCake, rating: 4.6 },
  { name: "Peda", description: "Soft saffron-cardamom milk fudge rounds. Traditional temple sweet.", price: 70, category: "sweets", image: images.peda, rating: 4.5 },
  { name: "Barfi", description: "Creamy milk barfi topped with chopped nuts. Pure, milky goodness.", price: 80, category: "sweets", image: images.barfi, rating: 4.6 },
  { name: "Soan Papdi", description: "Flaky, airy strands of sweet gram flour & ghee that dissolve on the tongue.", price: 45, category: "sweets", image: images.soanPapdi, newArrival: true, rating: 4.4 },

  // ---- Cakes ----
  { name: "Chocolate Cake", description: "Moist layers of dark chocolate with silky ganache. A chocoholic's dream.", price: 550, category: "cakes", image: images.chocolateCake, bestSeller: true, rating: 4.9 },
  { name: "Black Forest", description: "Chocolate sponge with cherries, whipped cream & chocolate shavings.", price: 600, category: "cakes", image: images.blackForest, rating: 4.8 },
  { name: "Butterscotch Cake", description: "Caramelised butterscotch crunch layered with smooth cream.", price: 580, category: "cakes", image: images.butterscotch, rating: 4.7 },
  { name: "Pineapple Cake", description: "Light vanilla sponge with juicy pineapple chunks & fresh cream.", price: 520, category: "cakes", image: images.pineapple, rating: 4.6 },
  { name: "Red Velvet Cake", description: "Velvety red sponge with tangy cream cheese frosting. Pure luxury.", price: 650, category: "cakes", image: images.redVelvet, bestSeller: true, todaysSpecial: true, rating: 4.9 },
  { name: "Fruit Cake", description: "Rich sponge loaded with assorted fresh fruits & glazed cherries.", price: 620, category: "cakes", image: images.fruitCake, rating: 4.5 },
  { name: "Customized Birthday Cake", description: "Your dream cake, your design! Tell us the theme & we'll craft it fresh.", price: 1200, category: "cakes", image: images.customCake, bestSeller: true, newArrival: true, discount: 10, rating: 5.0 },

  // ---- Drinks ----
  { name: "Tea (Masala Chai)", description: "Aromatic spiced Indian tea brewed with milk, ginger & cardamom.", price: 25, category: "drinks", image: images.tea, bestSeller: true, rating: 4.8 },
  { name: "Coffee (Cappuccino)", description: "Espresso topped with steamed milk & velvety foam.", price: 50, category: "drinks", image: images.coffee, rating: 4.6 },
  { name: "Cold Drink", description: "Chilled aerated soft drinks to refresh your day.", price: 40, category: "drinks", image: images.coldDrink, rating: 4.3 },
  { name: "Lassi", description: "Thick, creamy sweet yogurt drink topped with malai & nuts.", price: 45, category: "drinks", image: images.lassi, todaysSpecial: true, rating: 4.7 },
  { name: "Mango Shake", description: "Rich, creamy mango milkshake bursting with seasonal Alphonso flavour.", price: 60, category: "drinks", image: images.mangoShake, newArrival: true, rating: 4.8 },
]

const testimonials = [
  { name: "Priya Sharma", role: "Birthday Celebration", rating: 5, message: "Booked my daughter's birthday party with Laziz. The cake was stunning and the balloon decoration was magical. Everything was perfect!" },
  { name: "Rahul Verma", role: "Regular Customer", rating: 5, message: "Best samosas and jalebi in the city! Always fresh, always crispy. Their gulab jamun is to die for." },
  { name: "Anjali Gupta", role: "Anniversary Order", rating: 5, message: "Ordered a customized red velvet cake for our anniversary. Beautifully decorated and delicious. Highly recommended!" },
  { name: "Mohit Singh", role: "Party Catering", rating: 4, message: "Catered our family function. Sweets were loved by everyone, especially the rasmalai. Will order again." },
  { name: "Sneha Patel", role: "Sweet Lover", rating: 5, message: "Authentic taste of traditional Indian sweets. Kaju katli and motichoor ladoo are absolutely premium quality." },
  { name: "Arjun Mehta", role: "Event Host", rating: 5, message: "Booked the party hall with DJ and photography. Professional service and the photos came out amazing. Thank you Laziz team!" },
]

async function main() {
  console.log("Seeding database...")

  // Clean existing
  await db.menuItem.deleteMany()
  await db.testimonial.deleteMany()

  for (const item of items) {
    await db.menuItem.create({
      data: {
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        image: item.image,
        veg: item.veg ?? true,
        bestSeller: item.bestSeller ?? false,
        todaysSpecial: item.todaysSpecial ?? false,
        newArrival: item.newArrival ?? false,
        discount: item.discount ?? 0,
        rating: item.rating ?? 4.5,
      },
    })
  }

  for (const t of testimonials) {
    await db.testimonial.create({ data: t })
  }

  const count = await db.menuItem.count()
  const tcount = await db.testimonial.count()
  console.log(`Seeded ${count} menu items and ${tcount} testimonials.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
