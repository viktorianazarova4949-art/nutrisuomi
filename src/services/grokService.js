const productModel = require("../models/productModel");
const storeModel = require("../models/storeModel");

async function generateRecipes({ storeId, productIds, preferences, locale }) {
  const responseLocale = locale === "ru" ? "ru" : "fi";
  if (!process.env.XAI_API_KEY) {
    const error = new Error(responseLocale === "ru"
      ? "Добавьте XAI_API_KEY в файл .env, чтобы включить Grok."
      : "Lisää XAI_API_KEY .env-tiedostoon, jotta Grok toimii.");
    error.statusCode = 503;
    throw error;
  }

  if (!storeModel.isStoreId(storeId)) {
    const error = new Error(responseLocale === "ru" ? "Выберите магазин из списка." : "Valitse kauppa listasta.");
    error.statusCode = 400;
    throw error;
  }

  if (!Array.isArray(productIds) || productIds.length === 0 || productIds.length > 30) {
    const error = new Error(responseLocale === "ru" ? "Выберите от 1 до 30 продуктов." : "Valitse 1–30 tuotetta.");
    error.statusCode = 400;
    throw error;
  }

  const availableProducts = productModel.getProducts(storeId);
  const validIds = new Set(availableProducts.map((product) => product.id));
  if (productIds.some((id) => typeof id !== "string" || !validIds.has(id))) {
    const error = new Error(responseLocale === "ru"
      ? "В списке есть продукты, которых нет в выбранном магазине."
      : "Valinnassa on tuotteita, joita valitussa kaupassa ei ole.");
    error.statusCode = 400;
    throw error;
  }

  const selectedNames = productModel.getProductNames(productIds, responseLocale);
  const safePreferences = typeof preferences === "string" ? preferences.trim().slice(0, 300) : "";
  const model = process.env.GROK_MODEL || "grok-3-mini";
  const store = storeModel.getStores().find((item) => item.id === storeId);

  let response;
  try {
    response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.XAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({
        model,
        temperature: 0.7,
        max_tokens: 900,
        messages: [
          {
            role: "system",
            content: responseLocale === "ru"
              ? "Ты помощник по повседневному питанию и домашней кухне. Предлагай простые рецепты только из перечисленных продуктов, добавляя примерные количества на одну порцию и короткие шаги приготовления. По возможности отмечай представленные группы продуктов. Не выдумывай калорийность, содержание нутриентов, лечебные эффекты и персональные медицинские рекомендации. Не называй рецепт сбалансированным без достаточных данных. Отвечай по-русски."
              : "Olet arjen ruoanlaiton ja ravitsemustiedon avustaja. Ehdota helppoja reseptejä vain luetelluista tuotteista, lisää suuntaa-antavat määrät yhdelle annokselle ja lyhyet valmistusohjeet. Kerro mahdollisuuksien mukaan, mitä ruokaryhmiä annoksessa on. Älä keksi energia- tai ravintoarvoja, terveysvaikutuksia tai henkilökohtaisia lääketieteellisiä ohjeita. Älä väitä reseptiä tasapainoiseksi ilman riittäviä tietoja. Vastaa suomeksi."
          },
          {
            role: "user",
            content: responseLocale === "ru"
              ? `Магазин: ${store.nameRu}. Продукты: ${selectedNames.join(", ")}.${safePreferences ? ` Пожелания: ${safePreferences}.` : ""}`
              : `Kauppa: ${store.nameFi}. Valitut tuotteet: ${selectedNames.join(", ")}.${safePreferences ? ` Toiveet: ${safePreferences}.` : ""}`
          }
        ]
      })
    });
  } catch {
    const error = new Error(responseLocale === "ru"
      ? "Не удалось связаться с Grok. Проверьте подключение и повторите попытку."
      : "Grok-yhteyttä ei saatu. Tarkista verkkoyhteys ja yritä uudelleen.");
    error.statusCode = 502;
    throw error;
  }

  if (!response.ok) {
    const error = new Error(
      response.status === 401 || response.status === 403
        ? (responseLocale === "ru" ? "Grok отклонил API-ключ. Проверьте XAI_API_KEY." : "Grok hylkäsi API-avaimen. Tarkista XAI_API_KEY.")
        : (responseLocale === "ru" ? "Grok не смог подготовить рецепты. Попробуйте позже." : "Grok ei pystynyt luomaan reseptiä. Yritä myöhemmin uudelleen.")
    );
    error.statusCode = 502;
    throw error;
  }

  const data = await response.json();
  const content = data.choices && data.choices[0] && data.choices[0].message
    ? data.choices[0].message.content
    : null;
  if (typeof content !== "string" || !content.trim()) {
    const error = new Error(responseLocale === "ru" ? "Grok вернул пустой ответ. Попробуйте ещё раз." : "Grok palautti tyhjän vastauksen. Yritä uudelleen.");
    error.statusCode = 502;
    throw error;
  }

  return { text: content.trim(), model };
}

module.exports = { generateRecipes };
