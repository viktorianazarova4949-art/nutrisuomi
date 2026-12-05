const allStores = ["lidl", "prisma", "citymarket"];

const products = [
  { id: "oats", name: "Kaurahiutaleet", nameRu: "Овсяные хлопья", categoryKey: "grains", category: "Viljat", categoryRu: "Крупы", emoji: "🌾", stores: allStores },
  { id: "oat-milk", name: "Kaurajuoma", nameRu: "Овсяный напиток", categoryKey: "dairy-alternatives", category: "Kasvipohjaiset", categoryRu: "Растительные продукты", emoji: "🥛", stores: allStores },
  { id: "skyr", name: "Skyr", nameRu: "Скир", categoryKey: "dairy", category: "Maitotuotteet", categoryRu: "Молочные продукты", emoji: "🥣", stores: allStores },
  { id: "blueberries", name: "Mustikka", nameRu: "Черника", categoryKey: "berries", category: "Marjat", categoryRu: "Ягоды", emoji: "🫐", stores: allStores },
  { id: "lingonberries", name: "Puolukka", nameRu: "Брусника", categoryKey: "berries", category: "Marjat", categoryRu: "Ягоды", emoji: "🔴", stores: allStores },
  { id: "banana", name: "Banaani", nameRu: "Банан", categoryKey: "fruit", category: "Hedelmät", categoryRu: "Фрукты", emoji: "🍌", stores: allStores },
  { id: "salmon", name: "Lohifilee", nameRu: "Филе лосося", categoryKey: "fish", category: "Kala", categoryRu: "Рыба", emoji: "🐟", stores: allStores },
  { id: "potato", name: "Peruna", nameRu: "Картофель", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🥔", stores: allStores },
  { id: "carrot", name: "Porkkana", nameRu: "Морковь", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🥕", stores: allStores },
  { id: "beetroot", name: "Punajuuri", nameRu: "Свёкла", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🟣", stores: allStores },
  { id: "parsnip", name: "Palsternakka", nameRu: "Пастернак", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🥕", stores: ["prisma", "citymarket"] },
  { id: "rapeseed-oil", name: "Rypsiöljy", nameRu: "Рапсовое масло", categoryKey: "pantry", category: "Perustuotteet", categoryRu: "Базовые продукты", emoji: "🫒", stores: allStores },
  { id: "lentils", name: "Punaiset linssit", nameRu: "Красная чечевица", categoryKey: "legumes", category: "Palkokasvit", categoryRu: "Бобовые", emoji: "🫘", stores: allStores },
  { id: "wholegrain-pasta", name: "Täysjyväpasta", nameRu: "Цельнозерновая паста", categoryKey: "grains", category: "Viljat", categoryRu: "Крупы", emoji: "🍝", stores: allStores },
  { id: "tomatoes", name: "Tomaattimurska", nameRu: "Томаты в собственном соку", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🍅", stores: allStores },
  { id: "onion", name: "Sipuli", nameRu: "Лук", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🧅", stores: allStores },
  { id: "spinach", name: "Pinaatti", nameRu: "Шпинат", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🥬", stores: ["prisma", "citymarket"] },
  { id: "mushrooms", name: "Metsäsienet", nameRu: "Лесные грибы", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🍄", stores: ["prisma", "citymarket"] },
  { id: "quinoa", name: "Kvinoa", nameRu: "Киноа", categoryKey: "grains", category: "Viljat", categoryRu: "Крупы", emoji: "🌱", stores: ["prisma", "citymarket"] },
  { id: "nyhtokaura", name: "Nyhtökaura", nameRu: "Нятёкаура (овсяный белок)", categoryKey: "plant-protein", category: "Kasviproteiinit", categoryRu: "Растительный белок", emoji: "🌱", stores: ["prisma", "citymarket"] },
  { id: "raejuusto", name: "Raejuusto", nameRu: "Зернёный творог", categoryKey: "dairy", category: "Maitotuotteet", categoryRu: "Молочные продукты", emoji: "🧀", stores: allStores },
  { id: "tomato", name: "Tomaatti", nameRu: "Помидор", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🍅", stores: allStores },
  { id: "cucumber", name: "Kurkku", nameRu: "Огурец", categoryKey: "vegetables", category: "Kasvikset", categoryRu: "Овощи", emoji: "🥒", stores: allStores },
  { id: "rye-bread", name: "Ruisleipä", nameRu: "Ржаной хлеб", categoryKey: "grains", category: "Viljat", categoryRu: "Крупы", emoji: "🍞", stores: allStores },
  { id: "herring", name: "Silli", nameRu: "Сельдь", categoryKey: "fish", category: "Kala", categoryRu: "Рыба", emoji: "🐟", stores: allStores },
  { id: "eggs", name: "Kananmunat", nameRu: "Яйца", categoryKey: "eggs", category: "Kananmunat", categoryRu: "Яйца", emoji: "🥚", stores: allStores }
];

function getProducts(storeId) {
  return products
    .filter((product) => !storeId || product.stores.includes(storeId))
    .map(({ stores: availableAt, ...product }) => ({ ...product, availableAt }));
}

function getProductNames(productIds, locale = "fi") {
  const ids = new Set(productIds);
  return products
    .filter((product) => ids.has(product.id))
    .map((product) => locale === "ru" ? product.nameRu : product.name);
}

module.exports = { getProducts, getProductNames };
