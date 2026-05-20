/** Shared sample catalog for DB seed and frontend fallback */
const PRODUCTS = [
  { name: "GG Canvas Jacket", brand: "Gucci", price: 2850, category: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=85", featured: 1, description: "Iconic GG canvas bomber jacket with leather trim. A statement piece from the house of Gucci, crafted in Florence with signature web detailing." },
  { name: "Saffiano Leather Tote", brand: "Prada", price: 3200, category: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=85", featured: 1, description: "Classic Saffiano leather tote in Nero. Timeless Prada craftsmanship with structured silhouette and gold-tone hardware." },
  { name: "Oversized Hoodie", brand: "Balenciaga", price: 1250, category: "Tops", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=85", featured: 1, description: "Signature oversized hoodie in heavyweight cotton fleece. Balenciaga's street-luxury aesthetic with dropped shoulders and logo embroidery." },
  { name: "Le Smoking Jacket", brand: "Saint Laurent", price: 3590, category: "Outerwear", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=85", featured: 1, description: "The iconic Le Smoking tuxedo blazer. Saint Laurent's legendary silhouette reimagined in grain de poudre wool with satin lapels." },
  { name: "Intrecciato Cassette Bag", brand: "Bottega Veneta", price: 2100, category: "Bags", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=85", featured: 0, description: "Woven leather cassette bag in butter-soft lambskin. Bottega's signature intrecciato technique, hand-woven in Vicenza." },
  { name: "Puzzle Bag", brand: "Loewe", price: 2650, category: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=85", featured: 0, description: "Iconic geometric Puzzle bag in smooth calfskin. Loewe's architectural design with adjustable strap and magnetic closure." },
  { name: "Floral Silk Shirt", brand: "Gucci", price: 1450, category: "Tops", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=85", featured: 0, description: "Flowing silk shirt with botanical print. Alessandro Michele's romantic vision in lightweight crepe de chine." },
  { name: "Nylon Re-Nylon Jacket", brand: "Prada", price: 1890, category: "Outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=85", featured: 0, description: "Sustainable Re-Nylon jacket with detachable hood. Prada's commitment to recycled materials without compromising silhouette." },
  { name: "Triple S Sneakers", brand: "Balenciaga", price: 895, category: "Footwear", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=85", featured: 0, description: "Chunky Triple S sneakers in mixed materials. The shoe that defined the dad-shoe trend with triple-stacked sole." },
  { name: "Teddy Jacket", brand: "Saint Laurent", price: 2990, category: "Outerwear", image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=85", featured: 0, description: "Legendary Teddy shearling jacket in vintage brown. Rock'n'roll heritage with oversized collar and ribbed cuffs." },
  { name: "Lug Boots", brand: "Bottega Veneta", price: 1100, category: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85", featured: 0, description: "Lug sole boots in supple nappa leather. Bottega's refined take on utility footwear with signature intrecciato piping." },
  { name: "Flamenco Knot Bag", brand: "Loewe", price: 1850, category: "Bags", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=85", featured: 0, description: "Soft Flamenco bag with signature knot closure. Loewe's sculptural minimalism in nappa calfskin." },
  { name: "Cashmere Overcoat", brand: "Gucci", price: 4200, category: "Outerwear", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=85", featured: 1, description: "Double-breasted cashmere overcoat in camel. Italian mill craftsmanship with silk lining and horn buttons." },
  { name: "Re-Edition Shoulder Bag", brand: "Prada", price: 1750, category: "Bags", image: "https://images.unsplash.com/photo-1591564554559-26941169b49e?w=800&q=85", featured: 0, description: "Nylon Re-Edition 2000 shoulder bag with Saffiano trim. A 90s icon revived for the modern wardrobe." },
  { name: "Logo Cap", brand: "Balenciaga", price: 450, category: "Accessories", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e821?w=800&q=85", featured: 0, description: "Distressed cotton cap with embroidered logo. Streetwear essential from Demna's Balenciaga." },
  { name: "Silk Evening Dress", brand: "Saint Laurent", price: 3890, category: "Dresses", image: "https://images.unsplash.com/photo-1595777455318-e1fbcefce07f?w=800&q=85", featured: 1, description: "Floor-length silk crepe evening dress with open back. Parisian glamour for black-tie occasions." },
  { name: "Woven Leather Belt", brand: "Bottega Veneta", price: 590, category: "Accessories", image: "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=800&q=85", featured: 0, description: "Intrecciato woven leather belt with brushed silver buckle. Understated luxury for everyday tailoring." },
  { name: "Anagram Tote", brand: "Loewe", price: 2400, category: "Bags", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=85", featured: 0, description: "Canvas and leather Anagram tote. Jonathan Anderson's artisanal vision with hand-painted logo." },
  { name: "Wool Turtleneck", brand: "Gucci", price: 980, category: "Tops", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=85", featured: 0, description: "Fine-gauge merino wool turtleneck in ivory. Layering essential with ribbed cuffs and subtle GG embroidery." },
  { name: "Leather Oxford Shoes", brand: "Prada", price: 1150, category: "Footwear", image: "https://images.unsplash.com/photo-1614252239476-9523f5b9d0e0?w=800&q=85", featured: 0, description: "Polished calfskin Oxford shoes with brogue detailing. Milanese shoemaking tradition in deep burgundy." },
];

const BRANDS = [
  { name: "Gucci", desc: "Italian luxury since 1921", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=85" },
  { name: "Prada", desc: "Milanese refinement", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=85" },
  { name: "Balenciaga", desc: "Avant-garde design", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=85" },
  { name: "Saint Laurent", desc: "Parisian elegance", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=85" },
  { name: "Bottega Veneta", desc: "Quiet luxury", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=85" },
  { name: "Loewe", desc: "Artisanal craft", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85" },
];

const EDITORIAL = [
  { title: "Spring Edit", subtitle: "Light layers, bold silhouettes", image: "https://images.unsplash.com/photo-1469334031218-e3820cec8457?w=900&q=85" },
  { title: "Evening Wear", subtitle: "After dark sophistication", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85" },
  { title: "Accessories", subtitle: "The finishing touch", image: "https://images.unsplash.com/photo-1483985988350-763728e3685b?w=900&q=85" },
];

const HERO_IMAGE = "https://images.unsplash.com/photo-1483985988350-763728e3685b?w=1920&q=85";
const ABOUT_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85";

module.exports = { PRODUCTS, BRANDS, EDITORIAL, HERO_IMAGE, ABOUT_IMAGE };
