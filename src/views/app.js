const state = {
  locale: "fi",
  storeId: "lidl",
  stores: [],
  products: [],
  allProducts: [],
  recipes: [],
  selectedProducts: new Set(),
  savedRecipes: new Set(),
  shoppingList: new Map(),
  categoryKey: "all",
  recipeFilter: "all",
  openRecipeId: null,
  storageError: false
};

const translations = {
  fi: {
    title: "NutriSuomi — ravitsemustiede Suomessa",
    language: "Vaihda venäjän kieleen",
    "nav.home": "Etusivu",
    "nav.nutrition": "Ravitsemus",
    "nav.nordic": "Pohjoismainen ruokavalio",
    "nav.recipes": "Reseptit",
    "nav.fermentation": "Fermentointi",
    "nav.stores": "Kaupat",
    "nav.shopping": "Ostoslista",
    "nav.articles": "Artikkelit",
    "hero.eyebrow": "Ravitsemustiede Suomessa",
    "hero.title": "Hyvää ruokaa,<br><em>läheltä ja helposti.</em>",
    "hero.description": "Terveellisiä ruokaideoita Lidlistä, Prismasta ja K-Citymarketista — pohjoismaisella otteella ja ilman turhia sääntöjä.",
    "hero.cta": "Aloita valitsemalla kauppa",
    "hero.note1": "Pohjoisen maut",
    "hero.note2": "Arjen valinnat",
    "features.scienceTitle": "Ravitsemustieto",
    "features.scienceText": "Selkeää tietoa ruoan koostumuksesta.",
    "features.nordicTitle": "Pohjoiset raaka-aineet",
    "features.nordicText": "Kauraa, marjoja, kalaa ja juureksia.",
    "features.practicalTitle": "Kauppojen valikoima",
    "features.practicalText": "Ideoita tutuista ruokakaupoista.",
    "workflow.title": "Näin löydät sopivan aterian",
    "workflow.store": "Valitse kauppa",
    "workflow.products": "Merkitse kotona olevat tuotteet",
    "workflow.recipes": "Katso sopivat reseptit",
    "workflow.list": "Tulosta ostoslista",
    "fermentation.eyebrow": "Hapatetut ruoat",
    "fermentation.title": "Mitä fermentointi tarkoittaa?",
    "fermentation.intro": "Mikrobit muuttavat ruoan sokereita hapoiksi ja tuovat makuun happamuutta.",
    "fermentation.type": "Esimerkki: maitohappokäyminen",
    "fermentation.explainerTitle": "Suolaa, kasviksia ja aikaa",
    "fermentation.explainer": "Kaali suolataan ja pidetään oman liemensä alla. Maitohappobakteerit käyttävät kasvisten sokereita ja happamoittavat seosta. Hapan maku syntyy käymisen aikana — tämä ei ole sama asia kuin nopea etikkamarinadi.",
    "fermentation.sourceLink": "Katso testattu hapankaaliohje ↗",
    "fermentation.jarAlt": "Kuvitus lasipurkista, jossa kaali käy liemessä",
    "fermentation.illustrationCaption": "Kaali käymässä suolaliemessä — kuvitus",
    "fermentation.processEyebrow": "Vaihe vaiheelta",
    "fermentation.processTitle": "Näin hapatus etenee",
    "fermentation.processIntro": "Pidä kaali liemen alla ja anna luonnollisen käymisen tehdä työnsä.",
    "fermentation.processAlt": "Kuvitus neljästä vaiheesta: kaalin suikaloiminen, suolan lisääminen, käyminen purkissa ja jäähdyttäminen",
    "fermentation.step1Title": "Pilko kaali",
    "fermentation.step1Text": "Punnitse puhdas, tuore kaali.",
    "fermentation.step2Title": "Lisää suola",
    "fermentation.step2Text": "Käytä testatun ohjeen määrää: 3 rkl suolaa / noin 2,3 kg kaalia.",
    "fermentation.step3Title": "Pakkaa liemen alle",
    "fermentation.step3Text": "Painele puhtaaseen astiaan niin, että kaali peittyy nesteellä.",
    "fermentation.step4Title": "Käytä ja jäähdytä",
    "fermentation.step4Text": "Noin 21–24 °C:ssa käyminen kestää usein 3–4 viikkoa. Valmis hapankaali säilytetään jääkaapissa.",
    "fermentation.safetyTitle": "Tärkeää turvallisuudesta",
    "fermentation.safetyText": "Käytä puhdasta, elintarvikekäyttöön sopivaa astiaa ja luotettavaa ohjetta. Älä vähennä hapankaalin suolaa, ja pidä kasvikset liemen alla koko käymisen ajan. Jos pinnalle tulee hometta tai tuoksu on pilaantunut, älä maista tuotetta.",
    "fermentation.recipesEyebrow": "Kokeile kotona",
    "fermentation.recipesTitle": "Hapankaali ja reseptit",
    "fermentation.recipesIntro": "Noudata testatun ohjeen määriä ja säilytä valmis tuote kylmässä.",
    "fermentation.sauerkrautAlt": "Hapankaali lasipurkissa, kuvitus",
    "fermentation.ingredients": "Ainekset",
    "fermentation.method": "Valmistus",
    "fermentation.recipe1Meta": "Fermentointi · noin 3–4 viikkoa",
    "fermentation.recipe1Title": "Perinteinen hapankaali",
    "fermentation.recipe1Description": "Yksinkertainen lähtökohta maitohappokäymiseen.",
    "fermentation.recipe1Ingredient1": "Noin 2,3 kg tuoretta valkokaalia (5 lb)",
    "fermentation.recipe1Ingredient2": "3 rkl säilöntä- tai peittaussuolaa",
    "fermentation.recipe1Step1": "Suikaloi kaali ja sekoita se huolellisesti suolaan.",
    "fermentation.recipe1Step2": "Painele vähintään noin 3,8 litran puhtaaseen elintarvikeastiaan, kunnes kaalin omaa nestettä nousee pinnalle. Lisää puhdas paino.",
    "fermentation.recipe1Step3": "Pidä kaali 2,5–5 cm liemen pinnan alla. Käytä 21–24 °C:ssa noin 3–4 viikkoa ja siirrä valmiina jääkaappiin.",
    "fermentation.ryeImageAlt": "Ruisleipää ja silliä tarjoiluidean pohjaksi",
    "fermentation.recipe2Meta": "Tarjoiluidea · 10 min",
    "fermentation.recipe2Title": "Ruisleipä, silli ja hapankaali",
    "fermentation.recipe2Description": "Lisää hapankaali kylmänä ruisleivän ja sillin rinnalle.",
    "fermentation.recipe2Ingredient1": "2 viipaletta ruisleipää",
    "fermentation.recipe2Ingredient2": "40 g silliä",
    "fermentation.recipe2Ingredient3": "2 rkl valmista hapankaalia",
    "fermentation.recipe2Ingredient4": "1 rkl maustamatonta skyriä",
    "fermentation.recipe2Step1": "Levitä leivälle ohut kerros skyriä.",
    "fermentation.recipe2Step2": "Lisää silli ja valuta hapankaali. Tarjoa kylmänä leivän kanssa.",
    "fermentation.pastaImageAlt": "Linssipastaa tarjoiluidean pohjaksi",
    "fermentation.recipe3Meta": "Tarjoiluidea · 30 min",
    "fermentation.recipe3Title": "Linssibolognese hapankaalilla",
    "fermentation.recipe3Description": "Kokoa tuttu linssipasta ja tarjoa hapankaali erikseen raikkaana lisukkeena.",
    "fermentation.recipe3Ingredient1": "1 annos valmista linssibolognesea täysjyväpastalla",
    "fermentation.recipe3Ingredient2": "1–2 rkl hapankaalia annosta kohti",
    "fermentation.recipe3Step1": "Valmista linssibolognese reseptin ohjeella.",
    "fermentation.recipe3Step2": "Lisää hapankaali lautaselle kylmänä vasta tarjoiltaessa.",
    "fermentation.existingRecipeLink": "Avaa linssibolognesen resepti ↗",
    "fermentation.sourcesLabel": "Menetelmä ja turvallisuus:",
    "fermentation.generalSource": "Fermentoinnin yleiset ohjeet ↗",
    "nutrition.eyebrow": "Ravitsemus",
    "nutrition.title": "Mitä lautaselta löytyy?",
    "nutrition.intro": "Tutustu ruoan eri osiin ja tee arkeen sopivia valintoja.",
    "nutrition.carbsTitle": "Hiilihydraatit",
    "nutrition.carbsText": "Kaura, ruis ja muut viljat ovat osa monipuolista ruokavaliota.",
    "nutrition.proteinTitle": "Proteiinit",
    "nutrition.proteinText": "Kala, palkokasvit, maitotuotteet ja kasviproteiinit tuovat vaihtelua.",
    "nutrition.plantsTitle": "Kasvikset ja marjat",
    "nutrition.plantsText": "Vaihtele värejä ja kokeile sesongin kasviksia, hedelmiä ja marjoja.",
    "nordic.eyebrow": "Pohjoismainen ruokavalio",
    "nordic.title": "Luonnon rytmissä,<br><em>arjen ehdoilla.</em>",
    "nordic.description": "Pohjoisen ruokaperinteessä kohtaavat täysjyväviljat, juurekset, marjat, kala ja palkokasvit. Valitse sesongin mukaan ja kokoa omaan arkeesi sopivia aterioita.",
    "nordic.imageAlt": "Pohjoismainen aamupala marjoilla ja ruisleivällä",
    "nordic.cta": "Tutustu resepteihin",
    "recipes.eyebrow": "Reseptit suomalaisista kaupoista",
    "recipes.title": "Hyvää ruokaa, helposti",
    "recipes.caption": "Valitse kauppa ja löydä siihen sopivia ideoita.",
    "recipes.disclaimer": "Reseptit perustuvat esimerkkivalikoimaan; hintoja ja saldoja ei ole vahvistettu. Energia-arvoja ei ole laskettu.",
    "recipes.empty": "Tälle suodattimelle ei löytynyt reseptejä.",
    "recipes.store": "Valitse kauppa kohdasta Kaupat nähdäksesi sen valikoimaan sopivat reseptit.",
    "recipes.time": "{minutes} min",
    "recipes.energyUnavailable": "Energiaa ei ole laskettu",
    "recipes.matches": "{matched}/{total} valittua tuotetta",
    "recipes.details": "Katso resepti",
    "recipes.hide": "Sulje",
    "recipes.save": "Tallenna",
    "recipes.saved": "Tallennettu",
    "recipes.share": "Jaa",
    "recipes.add": "Lisää listalle",
    "recipes.allAtHome": "Kaikki ainekset löytyvät kotoa",
    "recipes.ingredients": "Ainekset ({count} annosta)",
    "recipes.servings": "{count} annosta",
    "recipes.allergens": "Allergeenit ainesosissa",
    "recipes.noAllergens": "Ainesosaluettelossa ei ole ilmoitettuja EU:n pääallergeeneja.",
    "recipes.allergenNote": "Tarkista aina tuotepakkausten allergeenimerkinnät ja mahdolliset jäämät.",
    "recipes.nutritionNote": "Reseptin energiaa tai ravintoaineita ei ole laskettu tuotemerkkien tiedoista. Tarkista kunkin tuotteen pakkausmerkinnät tai vertaa raaka-aineita Fineli-tietokannassa.",
    "recipes.nutritionSource": "Fineli – elintarvikkeiden koostumustietokanta ↗",
    "recipes.groups": "Ruokaryhmät",
    "recipes.steps": "Valmistus",
    "stores.eyebrow": "Kaupat",
    "stores.title": "Löydä oma lähikauppasi",
    "stores.intro": "Valitse kauppa rajataksesi reseptit ja tuotteet.",
    "stores.demoNotice": "Tämä on esimerkkivalikoima. Tuotteiden saatavuutta, varastosaldoja tai hintoja ei ole vahvistettu.",
    "stores.disclaimer": "Valikoima ja hinnat vaihtelevat myymälöittäin. Sivusto ei näytä reaaliaikaisia hintoja tai varastosaldoja.",
    "shopping.eyebrow": "Ostoslista ja resepti-ideat",
    "shopping.title": "Mitä sinulla on jo kotona?",
    "shopping.intro": "Valitse tuotteet — löydämme niihin sopivia reseptejä.",
    "shopping.productsTitle": "Valitse tuotteet",
    "shopping.selected": "valittu",
    "shopping.yourList": "Valitsemasi tuotteet",
    "shopping.empty": "Ei vielä tuotteita",
    "shopping.selectedProducts": "{count} tuotetta valittu",
    "shopping.listDescription": "Valitse tuotteita, niin ehdotamme reseptejä.",
    "shopping.listSelected": "Valinnastasi voi tehdä resepti-ideoita. Katso osumat reseptikorteista.",
    "shopping.atHome": "Tuotteet, joita sinulla jo on",
    "shopping.purchaseList": "Ostoslista",
    "shopping.purchaseListEmpty": "Ei vielä ostettavaa",
    "shopping.listHint": "Reseptistä lisätään listalle vain tuotteet, joita et ole merkinnyt kotoa löytyviksi.",
    "shopping.print": "Tulosta lista",
    "shopping.remove": "Poista listalta",
    "shopping.storageError": "Tallennus selaimeen ei onnistu. Muutokset eivät säily sivun sulkemisen jälkeen.",
    "shopping.printTitle": "Ostoslista",
    "shopping.printStore": "Kauppa",
    "shopping.preferences": "Reseptitoiveet",
    "shopping.optional": "valinnainen",
    "shopping.placeholder": "Esim. kasvisruokaa tai laktoositon",
    "shopping.grok": "Luo idea Grokilla",
    "shopping.loading": "Luodaan ideaa…",
    "shopping.aiCaption": "Tekoälyn resepti-idea valitsemistasi tuotteista",
    "shopping.chooseFirst": "Valitse ensin tuotteita, niin Grok voi ehdottaa reseptiä.",
    "shopping.grokError": "Idean luominen ei onnistunut.",
    "articles.eyebrow": "Artikkelit",
    "articles.title": "Tietoa, jota voi hyödyntää arjessa",
    "articles.oneTitle": "Ravitsemuksen perusteet",
    "articles.oneText": "Mitä makroravintoaineet ovat ja mistä niitä saa?",
    "articles.twoTitle": "Pohjoismainen ruokavalio",
    "articles.twoText": "Kaura, marjat, kala ja sesongin kasvikset osana ruokakulttuuria.",
    "articles.threeTitle": "Ostoksilla Suomessa",
    "articles.threeText": "Näin löydät tuttuja raaka-aineita lähikauppojen valikoimista.",
    "articles.read": "Lue lisää ↗",
    "articles.sources": "Ravitsemustiedon lähteitä:",
    "footer.note": "Tietoa ruoasta, ilman tiukkoja sääntöjä.",
    "category.all": "Kaikki",
    "category.grains": "Viljat",
    "category.dairy": "Maitotuotteet",
    "category.berries": "Marjat",
    "category.fruit": "Hedelmät",
    "category.fish": "Kala",
    "category.vegetables": "Kasvikset",
    "category.pantry": "Perustuotteet",
    "category.legumes": "Palkokasvit",
    "category.plant-protein": "Kasviproteiinit",
    "category.eggs": "Kananmunat",
    "category.dairy-alternatives": "Kasvipohjaiset",
    "filter.all": "Kaikki",
    "filter.breakfast": "Aamiaiset",
    "filter.lunch": "Lounaat",
    "filter.dinner": "Illalliset",
    "filter.snack": "Välipalat",
    "filter.budget": "Edulliset",
    "error.noStore": "Valitse kauppa.",
    "error.share": "Reseptin jakaminen ei onnistunut."
  },
  ru: {
    title: "NutriSuomi — питание в Финляндии",
    language: "Vaihda suomen kieleen",
    "nav.home": "Главная",
    "nav.nutrition": "Нутрициология",
    "nav.nordic": "Северная диета",
    "nav.recipes": "Рецепты",
    "nav.fermentation": "Ферментация",
    "nav.stores": "Магазины",
    "nav.shopping": "Список покупок",
    "nav.articles": "Статьи",
    "hero.eyebrow": "Нутрициология в Финляндии",
    "hero.title": "Вкусная еда —<br><em>рядом и просто.</em>",
    "hero.description": "Идеи блюд из Lidl, Prisma и K-Citymarket — в духе северной кухни, без строгих правил.",
    "hero.cta": "Сначала выберите магазин",
    "hero.note1": "Вкусы севера",
    "hero.note2": "На каждый день",
    "features.scienceTitle": "Знания о питании",
    "features.scienceText": "Понятно о составе продуктов.",
    "features.nordicTitle": "Северные продукты",
    "features.nordicText": "Овёс, ягоды, рыба и корнеплоды.",
    "features.practicalTitle": "Ассортимент магазинов",
    "features.practicalText": "Идеи из знакомых магазинов.",
    "workflow.title": "Как подобрать блюдо",
    "workflow.store": "Выберите магазин",
    "workflow.products": "Отметьте продукты, которые уже есть",
    "workflow.recipes": "Посмотрите подходящие рецепты",
    "workflow.list": "Распечатайте список покупок",
    "fermentation.eyebrow": "Ферментированные продукты",
    "fermentation.title": "Что такое ферментация?",
    "fermentation.intro": "Микроорганизмы превращают сахара продуктов в кислоты и придают им кисловатый вкус.",
    "fermentation.type": "Пример: молочнокислое брожение",
    "fermentation.explainerTitle": "Соль, овощи и время",
    "fermentation.explainer": "Капусту солят и держат под собственным рассолом. Молочнокислые бактерии используют сахара овощей и подкисляют смесь. Кислый вкус появляется во время брожения — это не то же самое, что быстрое маринование уксусом.",
    "fermentation.sourceLink": "Проверенный рецепт квашеной капусты ↗",
    "fermentation.jarAlt": "Иллюстрация стеклянной банки с капустой в рассоле",
    "fermentation.illustrationCaption": "Капуста бродит в рассоле — иллюстрация",
    "fermentation.processEyebrow": "По шагам",
    "fermentation.processTitle": "Как проходит ферментация",
    "fermentation.processIntro": "Держите капусту под рассолом, пока идёт естественное брожение.",
    "fermentation.processAlt": "Четыре этапа: нарезать капусту, добавить соль, оставить бродить в банке и охладить",
    "fermentation.step1Title": "Нарежьте капусту",
    "fermentation.step1Text": "Взвесьте чистую свежую капусту.",
    "fermentation.step2Title": "Добавьте соль",
    "fermentation.step2Text": "Соблюдайте проверенную пропорцию: 3 ст. л. соли на примерно 2,3 кг капусты.",
    "fermentation.step3Title": "Утрамбуйте под рассол",
    "fermentation.step3Text": "Плотно уложите в чистую ёмкость, чтобы капуста была покрыта жидкостью.",
    "fermentation.step4Title": "Дайте перебродить и охладите",
    "fermentation.step4Text": "При температуре около 21–24 °C брожение часто занимает 3–4 недели. Готовую капусту хранят в холодильнике.",
    "fermentation.safetyTitle": "Важно соблюдать безопасность",
    "fermentation.safetyText": "Используйте чистую ёмкость, пригодную для пищевых продуктов, и надёжный рецепт. Не уменьшайте количество соли в квашеной капусте и всё время держите овощи под рассолом. Если появилась плесень или неприятный запах порчи, не пробуйте продукт.",
    "fermentation.recipesEyebrow": "Попробуйте дома",
    "fermentation.recipesTitle": "Квашеная капуста и рецепты",
    "fermentation.recipesIntro": "Соблюдайте количества из проверенного рецепта, а готовый продукт храните в холодильнике.",
    "fermentation.sauerkrautAlt": "Квашеная капуста в стеклянной банке, иллюстрация",
    "fermentation.ingredients": "Ингредиенты",
    "fermentation.method": "Приготовление",
    "fermentation.recipe1Meta": "Ферментация · около 3–4 недель",
    "fermentation.recipe1Title": "Классическая квашеная капуста",
    "fermentation.recipe1Description": "Простой рецепт для знакомства с молочнокислым брожением.",
    "fermentation.recipe1Ingredient1": "Около 2,3 кг свежей белокочанной капусты (5 lb)",
    "fermentation.recipe1Ingredient2": "3 ст. л. соли для засолки или маринования",
    "fermentation.recipe1Step1": "Нашинкуйте капусту и тщательно перемешайте с солью.",
    "fermentation.recipe1Step2": "Плотно уложите в чистую пищевую ёмкость объёмом не менее 3,8 л, пока не выделится сок. Положите сверху чистый груз.",
    "fermentation.recipe1Step3": "Держите капусту на 2,5–5 см ниже уровня рассола. Ферментируйте около 3–4 недель при 21–24 °C, затем уберите в холодильник.",
    "fermentation.ryeImageAlt": "Ржаной хлеб с сельдью как основа идеи подачи",
    "fermentation.recipe2Meta": "Идея подачи · 10 мин",
    "fermentation.recipe2Title": "Ржаной хлеб, сельдь и квашеная капуста",
    "fermentation.recipe2Description": "Подавайте квашеную капусту холодной к ржаному хлебу и сельди.",
    "fermentation.recipe2Ingredient1": "2 ломтика ржаного хлеба",
    "fermentation.recipe2Ingredient2": "40 г сельди",
    "fermentation.recipe2Ingredient3": "2 ст. л. готовой квашеной капусты",
    "fermentation.recipe2Ingredient4": "1 ст. л. натурального скира",
    "fermentation.recipe2Step1": "Намажьте хлеб тонким слоем скира.",
    "fermentation.recipe2Step2": "Добавьте сельдь и отжатую капусту. Подавайте холодным.",
    "fermentation.pastaImageAlt": "Чечевичная паста как основа идеи подачи",
    "fermentation.recipe3Meta": "Идея подачи · 30 мин",
    "fermentation.recipe3Title": "Чечевичная болоньезе с квашеной капустой",
    "fermentation.recipe3Description": "Приготовьте чечевичную пасту, а квашеную капусту подайте отдельно как свежий гарнир.",
    "fermentation.recipe3Ingredient1": "1 порция готовой чечевичной болоньезе с цельнозерновой пастой",
    "fermentation.recipe3Ingredient2": "1–2 ст. л. квашеной капусты на порцию",
    "fermentation.recipe3Step1": "Приготовьте чечевичную болоньезе по рецепту.",
    "fermentation.recipe3Step2": "Положите квашеную капусту на тарелку холодной непосредственно перед подачей.",
    "fermentation.existingRecipeLink": "Открыть рецепт чечевичной болоньезе ↗",
    "fermentation.sourcesLabel": "Метод и безопасность:",
    "fermentation.generalSource": "Общие рекомендации по ферментации ↗",
    "nutrition.eyebrow": "Питание",
    "nutrition.title": "Что на вашей тарелке?",
    "nutrition.intro": "Знакомьтесь с составом продуктов и выбирайте то, что подходит вашему образу жизни.",
    "nutrition.carbsTitle": "Углеводы",
    "nutrition.carbsText": "Овёс, рожь и другие злаки могут быть частью разнообразного рациона.",
    "nutrition.proteinTitle": "Белки",
    "nutrition.proteinText": "Рыба, бобовые, молочные продукты и растительный белок для разнообразия.",
    "nutrition.plantsTitle": "Овощи и ягоды",
    "nutrition.plantsText": "Добавляйте разные цвета и пробуйте сезонные овощи, фрукты и ягоды.",
    "nordic.eyebrow": "Северная диета",
    "nordic.title": "В ритме природы,<br><em>для повседневной жизни.</em>",
    "nordic.description": "Северная кулинарная традиция объединяет цельные злаки, корнеплоды, ягоды, рыбу и бобовые. Выбирайте сезонные продукты и блюда под свой привычный уклад.",
    "nordic.imageAlt": "Северный завтрак с ягодами и ржаным хлебом",
    "nordic.cta": "К рецептам",
    "recipes.eyebrow": "Рецепты из финских магазинов",
    "recipes.title": "Вкусно и просто",
    "recipes.caption": "Выберите магазин, чтобы увидеть подходящие идеи.",
    "recipes.disclaimer": "Рецепты основаны на демонстрационном ассортименте; цены и наличие не подтверждены. Энергетическая ценность не рассчитана.",
    "recipes.empty": "Для этого фильтра рецептов пока нет.",
    "recipes.store": "Выберите магазин в разделе «Магазины», чтобы увидеть подходящие рецепты.",
    "recipes.time": "{minutes} мин",
    "recipes.energyUnavailable": "Энергетическая ценность не рассчитана",
    "recipes.matches": "Выбрано продуктов: {matched}/{total}",
    "recipes.details": "Смотреть рецепт",
    "recipes.hide": "Скрыть",
    "recipes.save": "Сохранить",
    "recipes.saved": "Сохранено",
    "recipes.share": "Поделиться",
    "recipes.add": "В список покупок",
    "recipes.allAtHome": "Все ингредиенты уже есть дома",
    "recipes.ingredients": "Ингредиенты ({count} порц.)",
    "recipes.servings": "Порций: {count}",
    "recipes.allergens": "Аллергены в ингредиентах",
    "recipes.noAllergens": "В списке ингредиентов нет известных основных аллергенов ЕС.",
    "recipes.allergenNote": "Всегда проверяйте маркировку аллергенов и следов на упаковках.",
    "recipes.nutritionNote": "Энергетическая и пищевая ценность рецепта не рассчитана по данным конкретных марок. Проверяйте упаковки продуктов или сравнивайте ингредиенты в базе Fineli.",
    "recipes.nutritionSource": "Fineli — база состава продуктов ↗",
    "recipes.groups": "Группы продуктов",
    "recipes.steps": "Приготовление",
    "stores.eyebrow": "Магазины",
    "stores.title": "Выберите свой магазин",
    "stores.intro": "Магазин фильтрует доступные рецепты и продукты.",
    "stores.demoNotice": "Это демонстрационный ассортимент. Наличие товаров, остатки и цены не подтверждены.",
    "stores.disclaimer": "Ассортимент и цены различаются по магазинам. Сайт не показывает актуальные цены и остатки.",
    "shopping.eyebrow": "Список покупок и идеи",
    "shopping.title": "Что уже есть дома?",
    "shopping.intro": "Отметьте продукты — подберём идеи рецептов.",
    "shopping.productsTitle": "Выберите продукты",
    "shopping.selected": "выбрано",
    "shopping.yourList": "Выбранные продукты",
    "shopping.empty": "Пока нет продуктов",
    "shopping.selectedProducts": "Выбрано продуктов: {count}",
    "shopping.listDescription": "Выберите продукты, чтобы увидеть рецепты.",
    "shopping.listSelected": "По вашему выбору можно составить идеи — смотрите совпадения в карточках.",
    "shopping.atHome": "Продукты, которые уже есть дома",
    "shopping.purchaseList": "Список покупок",
    "shopping.purchaseListEmpty": "Пока нечего покупать",
    "shopping.listHint": "В список рецепта попадут только продукты, которые вы не отметили как имеющиеся дома.",
    "shopping.print": "Распечатать список",
    "shopping.remove": "Убрать из списка",
    "shopping.storageError": "Не удалось сохранить данные в браузере. После закрытия страницы изменения пропадут.",
    "shopping.printTitle": "Список покупок",
    "shopping.printStore": "Магазин",
    "shopping.preferences": "Пожелания к рецептам",
    "shopping.optional": "необязательно",
    "shopping.placeholder": "Например, без мяса или без лактозы",
    "shopping.grok": "Придумать с Grok",
    "shopping.loading": "Готовим идею…",
    "shopping.aiCaption": "Идея рецепта по выбранным продуктам",
    "shopping.chooseFirst": "Сначала выберите продукты — Grok предложит идею на их основе.",
    "shopping.grokError": "Не удалось создать идею.",
    "articles.eyebrow": "Статьи",
    "articles.title": "Полезные знания на каждый день",
    "articles.oneTitle": "Основы питания",
    "articles.oneText": "Что такое макронутриенты и в каких продуктах они содержатся?",
    "articles.twoTitle": "Северная диета",
    "articles.twoText": "Овёс, ягоды, рыба и сезонные овощи в местной кухне.",
    "articles.threeTitle": "Покупки в Финляндии",
    "articles.threeText": "Как искать привычные ингредиенты в местных магазинах.",
    "articles.read": "Подробнее ↗",
    "articles.sources": "Источники по питанию:",
    "footer.note": "О еде — без строгих правил.",
    "category.all": "Все",
    "category.grains": "Крупы",
    "category.dairy": "Молочные продукты",
    "category.berries": "Ягоды",
    "category.fruit": "Фрукты",
    "category.fish": "Рыба",
    "category.vegetables": "Овощи",
    "category.pantry": "Базовые продукты",
    "category.legumes": "Бобовые",
    "category.plant-protein": "Растительный белок",
    "category.eggs": "Яйца",
    "category.dairy-alternatives": "Растительные продукты",
    "filter.all": "Все",
    "filter.breakfast": "Завтраки",
    "filter.lunch": "Обеды",
    "filter.dinner": "Ужины",
    "filter.snack": "Перекусы",
    "filter.budget": "Бюджетные",
    "error.noStore": "Выберите магазин.",
    "error.share": "Не удалось поделиться рецептом."
  }
};

const storeLogos = {
  lidl: { src: "/assets/lidl.png", alt: "Lidl" },
  prisma: { src: "/assets/prisma.png", alt: "Prisma" },
  citymarket: { src: "/assets/k-ruoka.png", alt: "K-Ruoka" }
};
const storeList = document.querySelector("#store-list");
const storeComparison = document.querySelector("#store-comparison");
const productList = document.querySelector("#product-list");
const categoryList = document.querySelector("#category-list");
const recipeFilterList = document.querySelector("#recipe-filter-list");
const recipeList = document.querySelector("#recipe-list");
const grokButton = document.querySelector("#grok-button");
const grokResult = document.querySelector("#grok-result");
const selectedProductList = document.querySelector("#selected-product-list");
const shoppingListTitle = document.querySelector("#shopping-list-title");
const shoppingListItems = document.querySelector("#shopping-list-items");
const printListButton = document.querySelector("#print-list-button");
const printSheet = document.querySelector("#print-sheet");
const storageStatus = document.querySelector("#storage-status");
const storageKey = "nutrisuomi-state-v1";
const pageRoutes = new Map([
  ["#etusivu", "home"],
  ["#ravitsemus", "nutrition"],
  ["#pohjoinen", "nordic"],
  ["#reseptit", "recipes"],
  ["#fermentointi", "fermentation"],
  ["#kaupat", "stores"],
  ["#ostoslista", "shopping"],
  ["#artikkelit", "articles"]
]);

function activatePage(page, updateHistory = false) {
  const activePanel = document.querySelector(`[data-page-panel="${page}"]`);
  if (!activePanel) return;

  document.querySelectorAll("[data-page-panel]").forEach((panel) => {
    panel.hidden = panel !== activePanel;
  });
  document.querySelectorAll(".topnav .nav-link").forEach((link) => {
    if (pageRoutes.get(link.hash) === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const hash = [...pageRoutes.entries()].find(([, route]) => route === page)?.[0];
  if (updateHistory && hash && location.hash !== hash) history.pushState({ page }, "", hash);
  window.scrollTo(0, 0);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const page = pageRoutes.get(link.hash);
  if (!page) return;

  event.preventDefault();
  activatePage(page, true);
});

window.addEventListener("popstate", () => {
  activatePage(pageRoutes.get(location.hash) || "home");
});

function t(key, values = {}) {
  let text = translations[state.locale][key] || translations.fi[key] || key;
  for (const [name, value] of Object.entries(values)) {
    text = text.replace(`{${name}}`, String(value));
  }
  return text;
}

function restorePersistentState() {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new Error("Saved application data has an invalid shape.");
    }

    if (saved.locale === "fi" || saved.locale === "ru") state.locale = saved.locale;
    if (["lidl", "prisma", "citymarket"].includes(saved.storeId)) state.storeId = saved.storeId;
    if (Array.isArray(saved.selectedProducts)) {
      state.selectedProducts = new Set(saved.selectedProducts.filter((id) => typeof id === "string"));
    }
    if (Array.isArray(saved.savedRecipes)) {
      state.savedRecipes = new Set(saved.savedRecipes.filter((id) => typeof id === "string"));
    }
    if (Array.isArray(saved.shoppingList)) {
      state.shoppingList = new Map(saved.shoppingList
        .filter((entry) => Array.isArray(entry) && typeof entry[0] === "string" && Array.isArray(entry[1]))
        .map(([id, amounts]) => [id, new Set(amounts.filter((amount) => typeof amount === "string"))]));
    }
  } catch (error) {
    state.storageError = true;
    console.error("Could not restore NutriSuomi data from browser storage.", error);
  }
}

function persistState() {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({
      locale: state.locale,
      storeId: state.storeId,
      selectedProducts: [...state.selectedProducts],
      savedRecipes: [...state.savedRecipes],
      shoppingList: [...state.shoppingList].map(([id, amounts]) => [id, [...amounts]])
    }));
    state.storageError = false;
  } catch (error) {
    state.storageError = true;
    console.error("Could not save NutriSuomi data to browser storage.", error);
  }
  renderStorageStatus();
}

function renderStorageStatus() {
  storageStatus.textContent = state.storageError ? t("shopping.storageError") : "";
  storageStatus.hidden = !state.storageError;
}

async function api(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || t("shopping.grokError"));
  return data;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function localizedStoreName(store) {
  return state.locale === "ru" ? store.nameRu : store.nameFi;
}

function localizedProductName(product) {
  return state.locale === "ru" ? product.nameRu : product.name;
}

function localizedAmount(amount) {
  if (state.locale !== "ru") return amount;
  return amount
    .replace(/\bkuivana\b/g, "в сухом виде")
    .replace(/\bviipaletta\b/g, "ломтика")
    .replace(/\bviipale\b/g, "ломтик")
    .replace(/\bkpl\b/g, "шт.")
    .replace(/\btl\b/g, "ч. л.")
    .replace(/\bg\b/g, "г")
    .replace(/\bml\b/g, "мл");
}

function applyLanguage() {
  document.documentElement.lang = state.locale;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = t(element.dataset.i18n);
    if (text.includes("<em>") || text.includes("<br>")) element.innerHTML = text;
    else element.textContent = text;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });

  const languageButton = document.querySelector("#language-toggle");
  languageButton.textContent = state.locale === "fi" ? "RU" : "FI";
  languageButton.setAttribute("aria-label", t("language"));
  renderStores();
  renderCategories();
  renderProducts();
  renderBasket();
  renderShoppingList();
  renderStorageStatus();
  renderRecipeFilters();
  renderRecipes();
}

function renderStores() {
  storeList.innerHTML = state.stores.map((store) => {
    const logo = storeLogos[store.id];
    return `
      <button class="store-card store-card--${escapeHtml(store.id)}${store.id === state.storeId ? " selected" : ""}" type="button" data-store="${escapeHtml(store.id)}" aria-pressed="${store.id === state.storeId}">
        <span class="store-logo-frame store-logo-frame--${escapeHtml(store.id)}">
          <img class="store-logo store-logo--${escapeHtml(store.id)}" src="${escapeHtml(logo.src)}" alt="${escapeHtml(logo.alt)}">
        </span>
        <span class="store-copy"><span class="store-name">${escapeHtml(localizedStoreName(store))}</span><span class="store-subtitle">${escapeHtml(state.locale === "ru" ? store.subtitleRu : store.subtitleFi)}</span></span>
        <span class="store-check" aria-hidden="true">✓</span>
      </button>
    `;
  }).join("");

  storeComparison.innerHTML = state.stores.map((store) => `
    <article class="store-compare-card">
      <span class="compare-store-name">${escapeHtml(localizedStoreName(store))}</span>
      <p>${escapeHtml(state.locale === "ru" ? store.strengthRu : store.strengthFi)}</p>
      <small>${escapeHtml(state.locale === "ru" ? store.noteRu : store.noteFi)}</small>
    </article>
  `).join("");
}

function renderCategories() {
  const categoryKeys = ["all", ...new Set(state.products.map((product) => product.categoryKey))];
  if (!categoryKeys.includes(state.categoryKey)) state.categoryKey = "all";

  categoryList.innerHTML = categoryKeys.map((key) => `
    <button type="button" class="category-chip${key === state.categoryKey ? " active" : ""}" data-category="${escapeHtml(key)}" aria-pressed="${key === state.categoryKey}">${escapeHtml(t(`category.${key}`))}</button>
  `).join("");
}

function renderProducts() {
  const products = state.categoryKey === "all"
    ? state.products
    : state.products.filter((product) => product.categoryKey === state.categoryKey);

  if (!products.length) {
    productList.innerHTML = `<p class="empty-state">${escapeHtml(t("recipes.empty"))}</p>`;
    return;
  }

  productList.innerHTML = products.map((product) => {
    const selected = state.selectedProducts.has(product.id);
    const category = state.locale === "ru" ? product.categoryRu : product.category;
    return `
      <button class="product-card${selected ? " selected" : ""}" type="button" data-product="${escapeHtml(product.id)}" aria-pressed="${selected}">
        <span class="product-check" aria-hidden="true"></span>
        <span class="product-emoji" aria-hidden="true">${escapeHtml(product.emoji)}</span>
        <span class="product-name">${escapeHtml(localizedProductName(product))}</span>
        <span class="product-category">${escapeHtml(category)}</span>
      </button>
    `;
  }).join("");
}

function renderBasket() {
  const count = state.selectedProducts.size;
  document.querySelector("#selected-count").textContent = String(count);
  document.querySelector("#basket-title").textContent = count
    ? t("shopping.selectedProducts", { count })
    : t("shopping.empty");
  document.querySelector("#basket-description").textContent = count
    ? t("shopping.listSelected")
    : t("shopping.listDescription");
  selectedProductList.innerHTML = [...state.selectedProducts]
    .map((id) => state.products.find((product) => product.id === id))
    .filter(Boolean)
    .map((product) => `<li>${escapeHtml(localizedProductName(product))}</li>`)
    .join("");
}

function renderShoppingList() {
  const entries = [...state.shoppingList]
    .map(([id, amounts]) => ({
      product: state.allProducts.find((item) => item.id === id),
      amounts: [...amounts]
    }))
    .filter((entry) => entry.product);

  shoppingListTitle.textContent = entries.length
    ? t("shopping.selectedProducts", { count: entries.length })
    : t("shopping.purchaseListEmpty");
  printListButton.disabled = entries.length === 0;
  shoppingListItems.innerHTML = entries.map(({ product, amounts }) => `
    <li>
      <span><strong>${escapeHtml(localizedProductName(product))}</strong>${amounts.length ? `<small>${escapeHtml(amounts.map(localizedAmount).join(" · "))}</small>` : ""}</span>
      <button type="button" class="remove-list-item" data-remove-shopping="${escapeHtml(product.id)}" aria-label="${escapeHtml(t("shopping.remove"))}: ${escapeHtml(localizedProductName(product))}">×</button>
    </li>
  `).join("");

  const store = state.stores.find((item) => item.id === state.storeId);
  const localizedStore = store ? localizedStoreName(store) : "";
  printSheet.innerHTML = `
    <p class="print-brand">NutriSuomi</p>
    <h1>${escapeHtml(t("shopping.printTitle"))}</h1>
    <p>${escapeHtml(t("shopping.printStore"))}: ${escapeHtml(localizedStore)}</p>
    <ul>${entries.map(({ product, amounts }) => `<li><strong>${escapeHtml(localizedProductName(product))}</strong>${amounts.length ? ` — ${escapeHtml(amounts.map(localizedAmount).join(" · "))}` : ""}</li>`).join("")}</ul>
    <p class="print-note">${escapeHtml(t("stores.demoNotice"))}</p>
  `;
}

const recipeFilters = ["all", "breakfast", "lunch", "dinner", "snack", "budget"];

function renderRecipeFilters() {
  recipeFilterList.innerHTML = recipeFilters.map((filter) => `
    <button type="button" class="filter-pill${filter === state.recipeFilter ? " active" : ""}" data-recipe-filter="${filter}" aria-pressed="${filter === state.recipeFilter}">${escapeHtml(t(`filter.${filter}`))}</button>
  `).join("");
}

function recipeText(recipe, fiKey, ruKey) {
  return state.locale === "ru" ? recipe[ruKey] : recipe[fiKey];
}

function renderRecipes() {
  const selected = state.selectedProducts;
  const filtered = state.recipes.filter((recipe) =>
    state.recipeFilter === "all" ||
    (state.recipeFilter === "budget" ? recipe.budget : recipe.categoryKey === state.recipeFilter)
  );
  const recipes = [...filtered].sort((a, b) => {
    const aMatch = a.productIds.filter((id) => selected.has(id)).length / a.totalCount;
    const bMatch = b.productIds.filter((id) => selected.has(id)).length / b.totalCount;
    return bMatch - aMatch;
  });

  if (!recipes.length) {
    recipeList.innerHTML = `<p class="empty-state">${escapeHtml(state.storeId ? t("recipes.empty") : t("recipes.store"))}</p>`;
    return;
  }

  recipeList.innerHTML = recipes.map((recipe) => {
    const matched = recipe.productIds.filter((id) => selected.has(id)).length;
    const missingCount = recipe.productIds.filter((id) => !selected.has(id)).length;
    const isOpen = state.openRecipeId === recipe.id;
    const saved = state.savedRecipes.has(recipe.id);
    const availableStores = recipe.availableAt
      .map((id) => state.stores.find((store) => store.id === id))
      .filter(Boolean);
    const tags = state.locale === "ru" ? recipe.tagsRu : recipe.tagsFi;
    const groups = state.locale === "ru" ? recipe.groupsRu : recipe.groupsFi;
    const steps = state.locale === "ru" ? recipe.stepsRu : recipe.stepsFi;
    const note = state.locale === "ru" ? recipe.noteRu : recipe.noteFi;
    const allergens = state.locale === "ru" ? recipe.allergensRu : recipe.allergensFi;
    const category = state.locale === "ru" ? recipe.categoryRu : recipe.category;
    const photoCredit = recipe.photoCredit && recipe.photoUrl
      ? `<a class="photo-credit recipe-photo-credit" href="${escapeHtml(recipe.photoUrl)}" target="_blank" rel="noreferrer">${escapeHtml(recipe.photoCredit)} ↗</a>`
      : "";

    return `
      <article class="recipe-card">
        <div class="recipe-visual recipe-visual--${escapeHtml(recipe.categoryKey)}">
          ${recipe.image ? `<img class="recipe-photo" src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipeText(recipe, "name", "nameRu"))}" loading="lazy">` : `<span class="recipe-placeholder" aria-hidden="true">${escapeHtml(recipe.emoji)}</span>`}
          ${photoCredit}
          <span class="recipe-category">${escapeHtml(category)}</span>
          <span class="recipe-time">◷ ${escapeHtml(t("recipes.time", { minutes: recipe.minutes }))}</span>
        </div>
        <div class="recipe-content">
          <h3>${escapeHtml(recipeText(recipe, "name", "nameRu"))}</h3>
          <p class="recipe-description">${escapeHtml(recipeText(recipe, "description", "descriptionRu"))}</p>
          <div class="store-badges">${availableStores.map((store) => `<span class="store-badge store-badge--${escapeHtml(store.id)}">${escapeHtml(localizedStoreName(store))}</span>`).join("")}</div>
          <div class="recipe-tags">${tags.map((tag) => `<span class="nutrient-tag">${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="recipe-meta">
            <span>◷ ${escapeHtml(t("recipes.time", { minutes: recipe.minutes }))}</span>
            <span>${escapeHtml(t("recipes.energyUnavailable"))}</span>
          </div>
          ${selected.size ? `<p class="recipe-match">${escapeHtml(t("recipes.matches", { matched, total: recipe.totalCount }))}</p>` : ""}
          <div class="recipe-actions">
            <button type="button" class="recipe-primary" data-recipe="${escapeHtml(recipe.id)}">${isOpen ? escapeHtml(t("recipes.hide")) : escapeHtml(t("recipes.details"))}</button>
            <button type="button" class="recipe-secondary" data-save="${escapeHtml(recipe.id)}" aria-pressed="${saved}">${saved ? "★" : "☆"} ${escapeHtml(saved ? t("recipes.saved") : t("recipes.save"))}</button>
          </div>
          ${isOpen ? `
            <div class="recipe-details">
              <p class="recipe-servings">${escapeHtml(t("recipes.servings", { count: recipe.servings }))}</p>
              <strong>${escapeHtml(t("recipes.ingredients", { count: recipe.servings }))}</strong>
              <ul class="ingredient-list">${recipe.ingredients.map((ingredient) => `<li>${escapeHtml(localizedProductName(ingredient))} — ${escapeHtml(localizedAmount(ingredient.amount))}</li>`).join("")}</ul>
              <strong>${escapeHtml(t("recipes.groups"))}</strong>
              <p>${groups.map(escapeHtml).join(" · ")}</p>
              <strong>${escapeHtml(t("recipes.allergens"))}</strong>
              <p>${allergens.length ? allergens.map(escapeHtml).join(" · ") : escapeHtml(t("recipes.noAllergens"))}</p>
              <p class="allergen-note">${escapeHtml(t("recipes.allergenNote"))}</p>
              <strong>${escapeHtml(t("recipes.energyUnavailable"))}</strong>
              <p class="nutrition-note">${escapeHtml(t("recipes.nutritionNote"))}</p>
              <a class="nutrition-source" href="https://fineli.fi/fineli/en/index" target="_blank" rel="noreferrer">${escapeHtml(t("recipes.nutritionSource"))}</a>
              <p class="recipe-note">${escapeHtml(note)}</p>
              <strong>${escapeHtml(t("recipes.steps"))}</strong>
              <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
              <div class="recipe-detail-actions">
                <button type="button" class="recipe-secondary" data-add="${escapeHtml(recipe.id)}" ${missingCount ? "" : "disabled"}>${escapeHtml(missingCount ? t("recipes.add") : t("recipes.allAtHome"))}</button>
                <button type="button" class="recipe-secondary" data-share="${escapeHtml(recipe.id)}">${escapeHtml(t("recipes.share"))}</button>
              </div>
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");
}

async function selectStore(storeId) {
  const [products, recipes] = await Promise.all([
    api(`/api/products?store=${encodeURIComponent(storeId)}`),
    api(`/api/recipes?store=${encodeURIComponent(storeId)}`)
  ]);
  const productIds = new Set(products.map((product) => product.id));
  state.storeId = storeId;
  state.categoryKey = "all";
  state.selectedProducts = new Set([...state.selectedProducts].filter((id) => productIds.has(id)));
  state.openRecipeId = null;
  grokResult.hidden = true;
  state.products = products;
  state.recipes = recipes;
  persistState();
  renderStores();
  renderCategories();
  renderProducts();
  renderBasket();
  renderRecipes();
}

document.querySelector("#language-toggle").addEventListener("click", () => {
  state.locale = state.locale === "fi" ? "ru" : "fi";
  persistState();
  applyLanguage();
});

storeList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-store]");
  if (!button || button.dataset.store === state.storeId) return;
  try {
    await selectStore(button.dataset.store);
  } catch (error) {
    storeList.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
  }
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.categoryKey = button.dataset.category;
  renderCategories();
  renderProducts();
});

productList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (!button) return;
  if (state.selectedProducts.has(button.dataset.product)) state.selectedProducts.delete(button.dataset.product);
  else state.selectedProducts.add(button.dataset.product);
  persistState();
  renderProducts();
  renderBasket();
  renderRecipes();
});

recipeFilterList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-recipe-filter]");
  if (!button) return;
  state.recipeFilter = button.dataset.recipeFilter;
  renderRecipeFilters();
  renderRecipes();
});

recipeList.addEventListener("click", async (event) => {
  const openButton = event.target.closest("[data-recipe]");
  const saveButton = event.target.closest("[data-save]");
  const addButton = event.target.closest("[data-add]");
  const shareButton = event.target.closest("[data-share]");

  if (openButton) {
    state.openRecipeId = state.openRecipeId === openButton.dataset.recipe ? null : openButton.dataset.recipe;
    renderRecipes();
  } else if (saveButton) {
    const id = saveButton.dataset.save;
    if (state.savedRecipes.has(id)) state.savedRecipes.delete(id);
    else state.savedRecipes.add(id);
    persistState();
    renderRecipes();
  } else if (addButton) {
    const recipe = state.recipes.find((item) => item.id === addButton.dataset.add);
    if (!recipe) return;
    recipe.ingredients.forEach((ingredient) => {
      if (state.selectedProducts.has(ingredient.id)) return;
      const amounts = state.shoppingList.get(ingredient.id) || new Set();
      amounts.add(ingredient.amount);
      state.shoppingList.set(ingredient.id, amounts);
    });
    persistState();
    renderShoppingList();
    activatePage("shopping", true);
  } else if (shareButton) {
    const recipe = state.recipes.find((item) => item.id === shareButton.dataset.share);
    if (!recipe) return;
    const url = `${location.origin}/#reseptit`;
    try {
      if (navigator.share) await navigator.share({ title: recipeText(recipe, "name", "nameRu"), url });
      else if (navigator.clipboard) await navigator.clipboard.writeText(url);
      else throw new Error(t("error.share"));
    } catch (error) {
      if (error.name !== "AbortError") {
        grokResult.textContent = error.message || t("error.share");
        grokResult.classList.add("error");
        grokResult.hidden = false;
      }
    }
  }
});

shoppingListItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-shopping]");
  if (!button) return;
  state.shoppingList.delete(button.dataset.removeShopping);
  persistState();
  renderShoppingList();
});

printListButton.addEventListener("click", () => {
  if (printListButton.disabled) return;
  window.print();
});

grokButton.addEventListener("click", async () => {
  if (!state.selectedProducts.size) {
    grokResult.textContent = t("shopping.chooseFirst");
    grokResult.classList.remove("error");
    grokResult.hidden = false;
    return;
  }

  grokButton.disabled = true;
  grokButton.querySelector("[data-i18n]").textContent = t("shopping.loading");
  grokResult.hidden = true;
  try {
    const result = await api("/api/grok/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        storeId: state.storeId,
        productIds: [...state.selectedProducts],
        preferences: document.querySelector("#preferences").value,
        locale: state.locale
      })
    });
    grokResult.textContent = result.text;
    grokResult.classList.remove("error");
  } catch (error) {
    grokResult.textContent = error.message;
    grokResult.classList.add("error");
  } finally {
    grokResult.hidden = false;
    grokButton.disabled = false;
    grokButton.querySelector("[data-i18n]").textContent = t("shopping.grok");
  }
});

async function initialize() {
  restorePersistentState();
  activatePage(pageRoutes.get(location.hash) || "home");
  try {
    const [stores, allProducts] = await Promise.all([api("/api/stores"), api("/api/products")]);
    state.stores = stores;
    state.allProducts = allProducts;
    const productIds = new Set(allProducts.map((product) => product.id));
    state.selectedProducts = new Set([...state.selectedProducts].filter((id) => productIds.has(id)));
    state.shoppingList = new Map([...state.shoppingList].filter(([id]) => productIds.has(id)));
    if (!state.stores.some((store) => store.id === state.storeId)) state.storeId = state.stores[0].id;
    applyLanguage();
    await selectStore(state.storeId);
  } catch (error) {
    storeList.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
    productList.innerHTML = "";
    recipeList.innerHTML = "";
  }
}

initialize();
