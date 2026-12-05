const stores = [
  {
    id: "lidl",
    nameFi: "Lidl",
    nameRu: "Lidl",
    subtitleFi: "Edulliset arjen ostokset",
    subtitleRu: "Доступные покупки на каждый день",
    strengthFi: "Kauratuotteita, kalaa, kasviproteiineja ja Sydänmerkki-tuotteita.",
    strengthRu: "Овсяные продукты, рыба, растительный белок и товары с маркой Sydänmerkki.",
    noteFi: "Tuotevalikoima ja hinnat vaihtelevat myymälöittäin.",
    noteRu: "Ассортимент и цены зависят от конкретного магазина."
  },
  {
    id: "prisma",
    nameFi: "Prisma",
    nameRu: "Prisma",
    subtitleFi: "Laaja valikoima",
    subtitleRu: "Широкий ассортимент",
    strengthFi: "Laaja valikoima, tuoreita kasviksia ja marjoja sekä Foodin-tuotteita.",
    strengthRu: "Широкий ассортимент, свежие овощи, ягоды и продукты Foodin.",
    noteFi: "Saatavuus vaihtelee myymälöittäin ja sesongin mukaan.",
    noteRu: "Наличие зависит от магазина и сезона."
  },
  {
    id: "citymarket",
    nameFi: "K-Citymarket",
    nameRu: "K-Citymarket",
    subtitleFi: "Tuoretta ja paikallista",
    subtitleRu: "Свежие и местные продукты",
    strengthFi: "Tuoretiski, kalaa ja lihaa sekä Elovena- ja lähituotteita.",
    strengthRu: "Свежая рыба и мясо, продукты Elovena и местных производителей.",
    noteFi: "Tuotevalikoima ja hinnat vaihtelevat myymälöittäin.",
    noteRu: "Ассортимент и цены зависят от конкретного магазина."
  }
];

function getStores() {
  return stores;
}

function isStoreId(storeId) {
  return stores.some((store) => store.id === storeId);
}

module.exports = { getStores, isStoreId };
