// A generic design study. Replace these examples only with confirmed information.
// Opening hours run Monday–Sunday in local time. null means closed.
window.shop = {
  brand: "Vape Shop",
  logo: "", // Optional path to a transparent wordmark
  zone: "Europe/Moscow",
  city: { ru: "Кострома", tr: "Kostroma", en: "Kostroma" },
  address: { ru: "Центр города", tr: "Şehir merkezi", en: "City centre" },
  landmark: { ru: "Сусанинская площадь", tr: "Susaninskaya Meydanı", en: "Susaninskaya Square" },
  map: "https://yandex.ru/maps/7/kostroma/?text=Сусанинская%20площадь%20Кострома",
  sample: true,
  contacts: {vk:"", telegram:"", phone:"", whatsapp:""}, // VK and Telegram names, E.164 phone numbers
  schedule: [["10:00","21:00"],["10:00","21:00"],["10:00","21:00"],["10:00","21:00"],["10:00","22:00"],["10:00","22:00"],["11:00","20:00"]]
}

// Sample catalogue values only. Entries contain the display name in Russian, Turkish,
// English, the illustrated price in rubles, and the column in the category sheet.
window.shop.catalogue=[
 [['Под-система Slim','Slim pod cihazı','Slim pod',1490,0],['Боксмод Titan','Titan kutu mod','Titan box mod',3290,1],['Под-система Mini','Mini pod cihazı','Mini pod',1790,2]],
 [['Жидкость Grey · 10 мл','Grey likit · 10 ml','Grey liquid · 10 ml',290,0],['Жидкость Black · 30 мл','Black likit · 30 ml','Black liquid · 30 ml',490,1],['Жидкость Red · 20 мл','Red likit · 20 ml','Red liquid · 20 ml',390,2]],
 [['Табак для кальяна · 25 г','Nargile tütünü · 25 g','Hookah tobacco · 25 g',260,0],['Табак для кальяна · 50 г','Nargile tütünü · 50 g','Hookah tobacco · 50 g',480,1],['Табак для кальяна · 100 г','Nargile tütünü · 100 g','Hookah tobacco · 100 g',890,2]],
 [['Сменный картридж','Yedek kartuş','Pod cartridge',350,0],['Испаритель','Yedek bobin','Replacement coil',190,1],['Кабель USB-C','USB-C kablo','USB-C cable',450,2]]
]
