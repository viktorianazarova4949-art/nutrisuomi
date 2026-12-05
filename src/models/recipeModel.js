const productModel = require("./productModel");
const storeModel = require("./storeModel");

const recipes = [
  {
    id: "overnight-oats",
    name: "Yön yli -kaura mustikalla ja skyrillä",
    nameRu: "Овсянка с черникой и скиром",
    categoryKey: "breakfast",
    category: "Aamiainen",
    categoryRu: "Завтрак",
    emoji: "🫐",
    image: "/assets/recipes/overnight-oats.jpg",
    photoCredit: "Ash TheFreecycler · CC BY 2.0",
    photoUrl: "https://commons.wikimedia.org/wiki/File:Porridge_oats_with_blueberries_and_cinnamon.jpg",
    minutes: 5,
    kcal: null,
    budget: true,
    description: "Kaurahiutaleita, pohjoisia marjoja ja skyr — valmistele illalla.",
    descriptionRu: "Овсяные хлопья, северные ягоды и скир — приготовьте с вечера.",
    ingredients: [
      { productId: "oats", amount: "40 g" },
      { productId: "skyr", amount: "150 g" },
      { productId: "oat-milk", amount: "100 ml" },
      { productId: "blueberries", amount: "50 g" },
      { productId: "lingonberries", amount: "30 g" }
    ],
    tagsFi: ["Kuitu", "Proteiini", "Helppo", "Edullinen"],
    tagsRu: ["Клетчатка", "Белок", "Просто", "Бюджетно"],
    groupsFi: ["Viljat", "Marjat", "Maitotuotteet"],
    groupsRu: ["Злаки", "Ягоды", "Молочные продукты"],
    noteFi: "Valitse maustamaton skyr; tuotteiden koostumus vaihtelee tuotemerkeittäin.",
    noteRu: "Выбирайте натуральный скир: состав продуктов различается у разных марок.",
    stepsFi: [
      "Sekoita kaurahiutaleet, skyr ja kaurajuoma kulhossa.",
      "Peitä ja anna tekeytyä jääkaapissa yön yli. Lisää marjat ennen tarjoilua."
    ],
    stepsRu: [
      "Смешайте овсяные хлопья, скир и овсяный напиток.",
      "Накройте и оставьте в холодильнике на ночь. Перед подачей добавьте ягоды."
    ]
  },
  {
    id: "uunilohi-juureksilla",
    name: "Uunilohi juureksilla",
    nameRu: "Лосось с корнеплодами в духовке",
    categoryKey: "lunch",
    category: "Lounas",
    categoryRu: "Обед",
    emoji: "🐟",
    image: "/assets/recipes/uunilohi.jpg",
    minutes: 35,
    kcal: null,
    budget: false,
    description: "Lohi ja sesongin juurekset kypsyvät samalla pellillä.",
    descriptionRu: "Лосось и сезонные корнеплоды запекаются на одном противне.",
    ingredients: [
      { productId: "salmon", amount: "125 g" },
      { productId: "potato", amount: "150 g" },
      { productId: "carrot", amount: "70 g" },
      { productId: "beetroot", amount: "70 g" },
      { productId: "rapeseed-oil", amount: "1 tl" }
    ],
    tagsFi: ["Omega-3", "Kala", "Sesongin mukaan"],
    tagsRu: ["Омега-3", "Рыба", "По сезону"],
    groupsFi: ["Kala", "Kasvikset", "Peruna"],
    groupsRu: ["Рыба", "Овощи", "Картофель"],
    noteFi: "Tarkista kalan kypsyys ja tuotepakkauksen valmistusohjeet.",
    noteRu: "Проверяйте готовность рыбы и инструкцию по приготовлению на упаковке.",
    stepsFi: [
      "Kuumenna uuni 200 °C:seen. Pilko juurekset ja sekoita rypsiöljyyn.",
      "Paahda juureksia noin 20 minuuttia. Lisää lohi ja kypsennä loppuun."
    ],
    stepsRu: [
      "Разогрейте духовку до 200 °C. Нарежьте корнеплоды и смешайте с рапсовым маслом.",
      "Запекайте около 20 минут. Добавьте лосось и доведите до готовности."
    ]
  },
  {
    id: "linssi-bolognese",
    name: "Linssi-bolognese täysjyväpastalla",
    nameRu: "Чечевичная болоньезе с цельнозерновой пастой",
    categoryKey: "dinner",
    category: "Illallinen",
    categoryRu: "Ужин",
    emoji: "🍝",
    image: "/assets/recipes/lentil-bolognese.jpg",
    photoCredit: "Katrin Gilger · CC BY-SA 2.0",
    photoUrl: "https://commons.wikimedia.org/wiki/File:Pasta%2C_Rocket%2C_Red_Lentils_%26_Goat_Cheese_%284370431939%29.jpg",
    minutes: 30,
    kcal: null,
    budget: true,
    description: "Kasvipohjainen arkikastike linsseistä ja tomaateista.",
    descriptionRu: "Растительный соус на каждый день из чечевицы и томатов.",
    ingredients: [
      { productId: "lentils", amount: "50 g, kuivana" },
      { productId: "wholegrain-pasta", amount: "70 g, kuivana" },
      { productId: "tomatoes", amount: "120 g" },
      { productId: "onion", amount: "40 g" },
      { productId: "rapeseed-oil", amount: "1 tl" }
    ],
    tagsFi: ["Kasvis", "Kuitu", "Edullinen"],
    tagsRu: ["Растительное", "Клетчатка", "Бюджетно"],
    groupsFi: ["Palkokasvit", "Täysjyvävilja", "Kasvikset"],
    groupsRu: ["Бобовые", "Цельнозерновые", "Овощи"],
    noteFi: "Hinta ja ravintosisältö riippuvat valituista tuotteista ja kaupan ajankohtaisista hinnoista.",
    noteRu: "Стоимость и пищевая ценность зависят от выбранных продуктов и актуальных цен в магазине.",
    stepsFi: [
      "Keitä pasta pakkauksen ohjeen mukaan. Huuhtele linssit.",
      "Kuullota sipuli rypsiöljyssä, lisää tomaatit ja linssit. Hauduta kypsäksi ja tarjoa pastan kanssa."
    ],
    stepsRu: [
      "Отварите пасту по инструкции. Промойте чечевицу.",
      "Потушите лук в рапсовом масле, добавьте томаты и чечевицу. Готовьте до мягкости, подавайте с пастой."
    ]
  },
  {
    id: "nyhtokaura-pasta",
    name: "Nyhtökaurapasta tomaatilla",
    nameRu: "Паста с нятёкаурой и томатами",
    categoryKey: "dinner",
    category: "Illallinen",
    categoryRu: "Ужин",
    emoji: "🌱",
    image: "/assets/recipes/nyhtokaura-pasta.jpg",
    minutes: 25,
    kcal: null,
    budget: false,
    description: "Suomalainen kauraproteiini, tomaattikastike ja täysjyväpasta.",
    descriptionRu: "Финский овсяный белок, томатный соус и цельнозерновая паста.",
    ingredients: [
      { productId: "nyhtokaura", amount: "100 g" },
      { productId: "wholegrain-pasta", amount: "70 g, kuivana" },
      { productId: "tomatoes", amount: "120 g" },
      { productId: "onion", amount: "40 g" },
      { productId: "rapeseed-oil", amount: "1 tl" }
    ],
    tagsFi: ["Kasvis", "Proteiini", "Nopea"],
    tagsRu: ["Растительное", "Белок", "Быстро"],
    groupsFi: ["Kasviproteiini", "Täysjyvävilja", "Kasvikset"],
    groupsRu: ["Растительный белок", "Цельнозерновые", "Овощи"],
    noteFi: "Tarkista tuotekohtainen ravintosisältö ja allergeenit pakkauksesta.",
    noteRu: "Проверяйте пищевую ценность и аллергены конкретного продукта на упаковке.",
    stepsFi: [
      "Keitä täysjyväpasta pakkauksen ohjeen mukaan.",
      "Kuullota sipuli, lisää tomaatit ja nyhtökaura. Kuumenna ja tarjoa pastan kanssa."
    ],
    stepsRu: [
      "Отварите цельнозерновую пасту по инструкции.",
      "Потушите лук, добавьте томаты и нятёкауру. Прогрейте и подавайте с пастой."
    ]
  },
  {
    id: "raejuusto-bowl",
    name: "Raejuustokulho kasviksilla",
    nameRu: "Боул с зернёным творогом и овощами",
    categoryKey: "snack",
    category: "Välipala",
    categoryRu: "Перекус",
    emoji: "🥣",
    image: null,
    minutes: 10,
    kcal: null,
    budget: true,
    description: "Raejuustoa, tuoreita kasviksia ja viipale ruisleipää.",
    descriptionRu: "Зернёный творог, свежие овощи и ломтик ржаного хлеба.",
    ingredients: [
      { productId: "raejuusto", amount: "150 g" },
      { productId: "tomato", amount: "80 g" },
      { productId: "cucumber", amount: "80 g" },
      { productId: "rye-bread", amount: "1 viipale" }
    ],
    tagsFi: ["Proteiini", "Kasvikset", "Nopea"],
    tagsRu: ["Белок", "Овощи", "Быстро"],
    groupsFi: ["Maitotuotteet", "Kasvikset", "Täysjyvävilja"],
    groupsRu: ["Молочные продукты", "Овощи", "Цельнозерновые"],
    noteFi: "Raejuuston ravintosisältö ja suolapitoisuus vaihtelevat tuotemerkeittäin.",
    noteRu: "Пищевая ценность и содержание соли в зернёном твороге зависят от марки.",
    stepsFi: [
      "Nosta raejuusto kulhoon.",
      "Pilko tomaatti ja kurkku, lisää kulhoon ja tarjoa ruisleivän kanssa."
    ],
    stepsRu: [
      "Выложите зернёный творог в миску.",
      "Нарежьте помидор и огурец, добавьте в миску и подавайте с ржаным хлебом."
    ]
  },
  {
    id: "ruisleipa-silli",
    name: "Ruisleipä, silli ja kasvikset",
    nameRu: "Ржаной хлеб с сельдью и овощами",
    categoryKey: "snack",
    category: "Välipala",
    categoryRu: "Перекус",
    emoji: "🍞",
    image: "/assets/recipes/ruisleipa-silli.jpg",
    photoCredit: "cyclonebill · CC BY-SA 2.0",
    photoUrl: "https://commons.wikimedia.org/wiki/File:Ristet_rugbr%C3%B8d_med_r%C3%B8get_sild%2C_r%C3%B8r%C3%A6g_og_skalottel%C3%B8g_%284315325951%29.jpg",
    minutes: 10,
    kcal: null,
    budget: true,
    description: "Suomalainen makupari ruisleivästä, sillistä ja tuoreista kasviksista.",
    descriptionRu: "Финское сочетание ржаного хлеба, сельди и свежих овощей.",
    ingredients: [
      { productId: "rye-bread", amount: "2 viipaletta" },
      { productId: "herring", amount: "40 g" },
      { productId: "tomato", amount: "60 g" },
      { productId: "cucumber", amount: "40 g" },
      { productId: "skyr", amount: "30 g" }
    ],
    tagsFi: ["Kala", "Kuitu", "Helppo"],
    tagsRu: ["Рыба", "Клетчатка", "Просто"],
    groupsFi: ["Täysjyvävilja", "Kala", "Kasvikset", "Maitotuotteet"],
    groupsRu: ["Цельнозерновые", "Рыба", "Овощи", "Молочные продукты"],
    noteFi: "Silli voi sisältää runsaasti suolaa; tarkista tuotteen pakkausmerkinnät.",
    noteRu: "Сельдь может содержать много соли — проверьте маркировку продукта.",
    stepsFi: [
      "Levitä ruisleivälle ohut kerros skyriä.",
      "Lisää silliä, tomaattia ja kurkkua. Tarjoa heti."
    ],
    stepsRu: [
      "Нанесите тонкий слой скира на ржаной хлеб.",
      "Добавьте сельдь, помидор и огурец. Подавайте сразу."
    ]
  },
  {
    id: "juures-linssikeitto",
    name: "Juures-linssikeitto",
    nameRu: "Чечевичный суп с корнеплодами",
    categoryKey: "lunch",
    category: "Lounas",
    categoryRu: "Обед",
    emoji: "🥣",
    image: null,
    minutes: 35,
    kcal: null,
    budget: true,
    description: "Lämmittävä keitto linsseistä, perunasta ja juureksista.",
    descriptionRu: "Сытный суп из чечевицы, картофеля и корнеплодов.",
    ingredients: [
      { productId: "lentils", amount: "100 g, kuivana" },
      { productId: "potato", amount: "200 g" },
      { productId: "carrot", amount: "100 g" },
      { productId: "onion", amount: "60 g" },
      { productId: "tomatoes", amount: "200 g" },
      { productId: "rapeseed-oil", amount: "2 tl" }
    ],
    tagsFi: ["Kasvis", "Kuitu", "Edullinen"],
    tagsRu: ["Растительное", "Клетчатка", "Бюджетно"],
    groupsFi: ["Palkokasvit", "Juurekset", "Kasvikset"],
    groupsRu: ["Бобовые", "Корнеплоды", "Овощи"],
    noteFi: "Lisää vettä ja mausteita oman maun mukaan; niitä ei ole mukana kauppalistassa.",
    noteRu: "Добавьте воду и специи по вкусу; они не включены в список продуктов.",
    stepsFi: [
      "Huuhtele linssit. Pilko peruna, porkkana ja sipuli.",
      "Kuullota sipuli öljyssä. Lisää linssit, kasvikset, tomaatit ja noin 700 ml vettä. Hauduta, kunnes linssit ja kasvikset ovat pehmeitä."
    ],
    stepsRu: [
      "Промойте чечевицу. Нарежьте картофель, морковь и лук.",
      "Обжарьте лук в масле. Добавьте чечевицу, овощи, томаты и около 700 мл воды. Варите до мягкости чечевицы и овощей."
    ]
  },
  {
    id: "kvinoa-sieni-pinaattikulho",
    name: "Kvinoa-sienikulho pinaatilla",
    nameRu: "Боул с киноа, грибами и шпинатом",
    categoryKey: "lunch",
    category: "Lounas",
    categoryRu: "Обед",
    emoji: "🍄",
    image: null,
    minutes: 25,
    kcal: null,
    budget: false,
    description: "Kvinoa, paistetut sienet ja pinaatti muodostavat helpon kulhoruoan.",
    descriptionRu: "Киноа, обжаренные грибы и шпинат — простой боул на обед.",
    ingredients: [
      { productId: "quinoa", amount: "120 g, kuivana" },
      { productId: "mushrooms", amount: "150 g" },
      { productId: "spinach", amount: "60 g" },
      { productId: "tomato", amount: "100 g" },
      { productId: "rapeseed-oil", amount: "2 tl" }
    ],
    tagsFi: ["Kasvis", "Helppo", "Kuitu"],
    tagsRu: ["Растительное", "Просто", "Клетчатка"],
    groupsFi: ["Viljat", "Kasvikset"],
    groupsRu: ["Крупы", "Овощи"],
    noteFi: "Tarkista kvinoan ja muiden pakattujen tuotteiden allergeenimerkinnät.",
    noteRu: "Проверяйте маркировку аллергенов на киноа и других упакованных продуктах.",
    stepsFi: [
      "Huuhtele ja keitä kvinoa pakkauksen ohjeen mukaan.",
      "Paista pilkotut sienet rypsiöljyssä. Lisää pinaatti pannulle hetkeksi ja tarjoa kvinoan sekä tomaatin kanssa."
    ],
    stepsRu: [
      "Промойте киноа и сварите по инструкции на упаковке.",
      "Обжарьте нарезанные грибы на рапсовом масле. Ненадолго добавьте шпинат и подавайте с киноа и помидором."
    ]
  },
  {
    id: "banaaniletut-kaurasta",
    name: "Banaaniletut kaurasta",
    nameRu: "Банановые оладьи из овсянки",
    categoryKey: "breakfast",
    category: "Aamiainen",
    categoryRu: "Завтрак",
    emoji: "🥞",
    image: null,
    minutes: 20,
    kcal: null,
    budget: true,
    description: "Kaurasta, banaanista ja kananmunista syntyvät helpot pannukakut.",
    descriptionRu: "Простые оладьи из овсянки, банана и яиц.",
    ingredients: [
      { productId: "oats", amount: "80 g" },
      { productId: "banana", amount: "1 kpl" },
      { productId: "eggs", amount: "2 kpl" },
      { productId: "skyr", amount: "100 g" },
      { productId: "rapeseed-oil", amount: "1 tl" }
    ],
    tagsFi: ["Aamiainen", "Proteiini", "Helppo"],
    tagsRu: ["Завтрак", "Белок", "Просто"],
    groupsFi: ["Viljat", "Hedelmät", "Kananmunat", "Maitotuotteet"],
    groupsRu: ["Крупы", "Фрукты", "Яйца", "Молочные продукты"],
    noteFi: "Kaura sisältää gluteenia; tarkista tuotekohtaiset merkinnät. Tarjoa skyriä lisukkeena.",
    noteRu: "Овёс содержит глютен; проверяйте маркировку продукта. Подавайте со скиром.",
    stepsFi: [
      "Soseuta banaani ja sekoita joukkoon kananmunat sekä kaurahiutaleet.",
      "Paista pieniä lettuja kevyesti öljytyllä pannulla. Tarjoa skyriä niiden kanssa."
    ],
    stepsRu: [
      "Разомните банан и смешайте с яйцами и овсяными хлопьями.",
      "Жарьте небольшие оладьи на слегка смазанной маслом сковороде. Подавайте со скиром."
    ]
  }
];

const recipeDetails = {
  "overnight-oats": { servings: 1, allergensFi: ["Maito", "Gluteenia sisältävät viljat"], allergensRu: ["Молоко", "Злаки с глютеном"] },
  "uunilohi-juureksilla": { servings: 1, allergensFi: ["Kala"], allergensRu: ["Рыба"] },
  "linssi-bolognese": { servings: 1, allergensFi: ["Gluteenia sisältävät viljat"], allergensRu: ["Злаки с глютеном"] },
  "nyhtokaura-pasta": { servings: 1, allergensFi: ["Gluteenia sisältävät viljat"], allergensRu: ["Злаки с глютеном"] },
  "raejuusto-bowl": { servings: 1, allergensFi: ["Maito", "Gluteenia sisältävät viljat"], allergensRu: ["Молоко", "Злаки с глютеном"] },
  "ruisleipa-silli": { servings: 1, allergensFi: ["Kala", "Maito", "Gluteenia sisältävät viljat"], allergensRu: ["Рыба", "Молоко", "Злаки с глютеном"] },
  "juures-linssikeitto": { servings: 2, allergensFi: [], allergensRu: [] },
  "kvinoa-sieni-pinaattikulho": { servings: 2, allergensFi: [], allergensRu: [] },
  "banaaniletut-kaurasta": { servings: 2, allergensFi: ["Kananmunat", "Maito", "Gluteenia sisältävät viljat"], allergensRu: ["Яйца", "Молоко", "Злаки с глютеном"] }
};

function getRecipes(storeId) {
  const stores = storeModel.getStores();
  const productsByStore = new Map(
    stores.map((store) => [
      store.id,
      new Map(productModel.getProducts(store.id).map((product) => [product.id, product]))
    ])
  );

  return recipes
    .map((recipe) => {
      const availableAt = stores
        .filter((store) => recipe.ingredients.every(({ productId }) => productsByStore.get(store.id).has(productId)))
        .map((store) => store.id);
      return { ...recipe, ...recipeDetails[recipe.id], availableAt };
    })
    .filter((recipe) => recipe.availableAt.length && (!storeId || recipe.availableAt.includes(storeId)))
    .map((recipe) => {
      const productMap = productsByStore.get(storeId || recipe.availableAt[0]);
      return {
        ...recipe,
        productIds: recipe.ingredients.map(({ productId }) => productId),
        totalCount: recipe.ingredients.length,
        ingredients: recipe.ingredients.map(({ productId, amount }) => ({
          ...productMap.get(productId),
          amount
        }))
      };
    });
}

module.exports = { getRecipes };
