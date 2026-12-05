function apiUrl(path) {
  return path;
}

const translations = {
  ru: {},
  ky: {
    "Главная":"Башкы бет","Каталог":"Каталог","О нас":"Биз жөнүндө","Контакты":"Байланыш","Корзина":"Корзина","Поиск запчастей...":"Бөлүкчө издөө...",
    "ПРЕМИАЛЬНОЕ КАЧЕСТВО":"ПРЕМиум САПАТ","Автозапчасти":"Авто бөлүктөрү","премиум-класса.":"премиум-класс.",
    "Надёжность. Стиль. Долговечность.":"Ишенимдүүлүк. Стиль. Узак мөөнөт.","Перейти в каталог":"Каталогго өтүү","Топ товары":"Эң популярдуу товарлар","Смотреть все":"Баарын көрүү",
    "Премиум качество":"Премиум сапат","Премиум<br>качество":"Премиум<br>сапат","Долгий срок службы":"Узак мөөнөттүү","Лучшая поддержка":"Мыкты колдоо","Гарантия на товары":"Товарларга гарантия","Быстрая доставка":"Тез жеткирүү",
    "Нужная деталь —":"Керектүү тетик —","для каждого километра.":"ар бир чакырым үчүн.","Ищите запчасти по названию или артикулу, сравнивайте варианты и обращайтесь к нам, если нужна помощь с выбором.":"Тетиктерди аталышы же артикулу боюнча издеп, варианттарды салыштырыңыз. Тандоого жардам керек болсо, бизге кайрылыңыз.","Открыть каталог":"Каталогду ачуу",
    "Нужная деталь —":"Керектүү тетик —","для каждого километра.":"ар бир чакырым үчүн.","Ищите запчасти по названию или артикулу, сравнивайте варианты и обращайтесь к нам, если нужна помощь с выбором.":"Тетиктерди аталышы же артикулу боюнча издеп, варианттарды салыштырыңыз. Тандоого жардам керек болсо, бизге кайрылыңыз.","Открыть каталог":"Каталогду ачуу",
    "Нужна помощь с выбором?":"Тандоо боюнча жардам керекпи?","Связаться с нами":"Биз менен байланышуу","Автозапчасти для уверенных поездок.":"Ишенимдүү жол үчүн авто бөлүктөр.",
    "Выберите свою":"Өзүңүздүн бөлүгүн","деталь.":"таңдаңыз.","Проверенные запчасти для уверенных поездок.":"Ишенимдүү жол үчүн текшерилген бөлүктөр.",
    "Поиск по названию или артикулу...":"Аты же артикул боюнча издөө...",
    "Сортировка":"Иреттөө","Популярное":"Популярдуу","Сначала дешевле":"Алгач арзан","Сначала дороже":"Алгач кымбат","По рейтингу":"Рейтинг боюнча","товаров":"товар",
    "Все запчасти":"Бардык бөлүктөр","Тормозная система":"Тормоз системасы","Электрика":"Электрика","Расходники":"Керектөө бөлүктөрү","Подвеска":"Подвеска","Двигатель":"Кыймылдаткыч",
    "В наличии":"Бар","В корзину":"Корзинага","Бронь 24 ч":"24 саат бронь","Избранное":"Тандалмалар","товаров":"товар","Удалить":"Өчүрүү","В избранном пока ничего нет":"Тандалмалар бош",
    "Отзывы":"Сын-пикирлер","Средняя оценка":"Орточо баа","Поделитесь впечатлениями...":"Көз караңыңызды жазыңыз...",
    "Отправить":"Жөнөтүү","О товаре":"Товар жөнүндө","Войдите, чтобы оставить отзыв":"Сын-пикир калтыруу үчүн кириңиз","Спасибо за отзыв!":"Сын-пикир үчүн рахмат!","Пока нет отзывов":"Азырынча сын-пикирлер жок","Выберите оценку":"Бааны тандаңыз",
    "О нас":"Биз жөнүндө","Детали, которым можно доверять.":"Ишенсе болот болгон бөлүктөр.","НАША ФИЛОСОФИЯ":"БИЗДИН ФИЛОСОФИЯ",
    "Качество — это уверенность.":"Сапат — бул ишеним.","довольных водителей":"канааттанган айдоочулар","опыта в автозапчастях":"авто бөлүктөрдө тажрыйба","заказов возвращаются к нам":"буйрутма кайтып келет","поддержка экспертов":"эксперттердин колдоосу",
    "Премиум качество":"Премиум сапат","Честный сервис":"Ачык сервис","Долгая служба":"Узак кызмат",
    "Свяжитесь с нами.":"Биз менен байланышыңыз.","WE ARE HERE FOR YOU":"БИЗ СИЗДИН ҮЧҮН БАР",
    "Подскажем, подберём и доставим нужную деталь.":"Тандап, керектүү бөлүктү жеткиребиз.","Поможем найти правильную деталь.":"Туура бөлүктү табууга жардам беребиз.",
    "Телефон":"Телефон","Email":"Электрондук почта","Адрес":"Дарек","График работы":"Иштөө графиги","Напишите нам":"Бизге жазыңыз","Ваше имя":"Аты-жөнүңүз","Телефон":"Телефон","Сообщение":"Кабар","Отправить сообщение":"Кабар жөнөтүү",
    "Тормозной диск Brembo":"Brembo тормоз диски","Свечи зажигания NGK Laser":"NGK Laser күйгүзүү шамдары","Масляный фильтр Bosch Premium":"Bosch Premium май фильтри","Амортизатор передний KYB":"KYB алды амортизатору","Тормозные колодки Akebono":"Akebono тормоз колодкалары","Аккумулятор Varta Blue":"Varta Blue аккумулятору","Воздушный фильтр Mann-Filter":"Mann-Filter аба фильтри","Комплект ремня ГРМ Gates":"Gates ГРМ ремен комплекту"
  },
  en: {
    "Главная":"Home","Каталог":"Catalog","О нас":"About Us","Контакты":"Contacts","Корзина":"Cart","Поиск запчастей...":"Search parts...",
    "ПРЕМИАЛЬНОЕ КАЧЕСТВО":"PREMIUM QUALITY","Автозапчасти":"Auto Parts","премиум-класса.":"premium quality.","Надёжность. Стиль. Долговечность.":"Reliability. Style. Durability.","Перейти в каталог":"Go to catalog","Топ товары":"Top Products","Смотреть все":"View All",
    "Премиум качество":"Premium Quality","Долгий срок службы":"Long Service Life","Лучшая поддержка":"Best Support","Гарантия на товары":"Product Warranty","Быстрая доставка":"Fast Delivery",
    "Нужна помощь с выбором?":"Need help choosing?","Связаться с нами":"Contact Us","Автозапчасти для уверенных поездок.":"Auto parts for confident journeys.",
    "Выберите свою":"Choose your","деталь.":"part.","Проверенные запчасти для уверенных поездок.":"Tested parts for confident journeys.","Поиск по названию или артикулу...":"Search by name or article...",
    "Сортировка":"Sort","Популярное":"Popular","Сначала дешевле":"Lowest price","Сначала дороже":"Highest price","По рейтингу":"By rating","товаров":"products",
    "Все запчасти":"All parts","Тормозная система":"Brake System","Электрика":"Electrical","Расходники":"Consumables","Подвеска":"Suspension","Двигатель":"Engine",
    "В наличии":"In stock","В корзину":"Add to cart","Бронь 24 ч":"Reserve 24h","Избранное":"Wishlist","товаров":"products","Удалить":"Remove","В избранном пока ничего нет":"No items in wishlist",
    "Отзывы":"Reviews","Средняя оценка":"Average rating","Поделитесь впечатлениями...":"Share your experience...",    "Отправить":"Submit","О товаре":"About this product","Пока нет отзывов":"No reviews yet","Выберите оценку":"Choose a rating",
    "Войдите, чтобы оставить отзыв":"Sign in to leave a review","Спасибо за отзыв!":"Thanks for your review!",
    "Детали, которым можно доверять.":"Parts you can trust.","НАША ФИЛОСОФИЯ":"OUR PHILOSOPHY","Качество — это уверенность.":"Quality means confidence.",
    "довольных водителей":"satisfied drivers","опыта в автозапчастях":"years in auto parts","заказов возвращаются к нам":"orders come back","поддержка экспертов":"expert support",
    "Честный сервис":"Honest Service","Долгая служба":"Long-lasting","Свяжитесь с нами.":"Get in touch.","WE ARE HERE FOR YOU":"WE ARE HERE FOR YOU",
    "Подскажем, подберём и доставим нужную деталь.":"We will advise, find and deliver the right part.","Поможем найти правильную деталь.":"We will help you find the right part.",
    "Телефон":"Phone","Email":"Email","Адрес":"Address","График работы":"Working hours","Напишите нам":"Write to us","Ваше имя":"Your name","Сообщение":"Message","Отправить сообщение":"Send message",
    "Тормозной диск Brembo":"Brembo Brake Disc","Свечи зажигания NGK Laser":"NGK Laser Spark Plugs","Масляный фильтр Bosch Premium":"Bosch Premium Oil Filter","Амортизатор передний KYB":"KYB Front Shock Absorber","Тормозные колодки Akebono":"Akebono Brake Pads","Аккумулятор Varta Blue":"Varta Blue Battery","Воздушный фильтр Mann-Filter":"Mann-Filter Air Filter","Комплект ремня ГРМ Gates":"Gates Timing Belt Kit"
  }
};
const adminTranslations = {
  ky: {
    "Админ":"Админ","Админ-панель":"Админ панели","Панель управления":"Башкаруу панели","На сайт":"Дүкөнгө өтүү","Демо-режим: данные сохраняются только в этом браузере.":"Демо режим: маалыматтар ушул браузерде гана сакталат.",
    "Товаров в каталоге":"Каталогдогу товарлар","Активные брони":"Активдүү брондор","Товаров в корзинах":"Себеттердеги товарлар","Отзывы покупателей":"Кардарлардын пикирлери",
    "Активность бронирований":"Брондоо активдүүлүгү","Последние 7 дней":"Акыркы 7 күн","Товары по категориям":"Категориялар боюнча товарлар","Последние брони":"Акыркы брондор",
    "Активна":"Активдүү","Истекла":"Мөөнөтү бүттү","Пока нет броней":"Азырынча брондор жок","Закрыть":"Жабуу"
  },
  en: {
    "Админ":"Admin","Админ-панель":"Admin panel","Панель управления":"Dashboard","На сайт":"Back to store","Демо-режим: данные сохраняются только в этом браузере.":"Demo mode: data is stored in this browser only.",
    "Товаров в каталоге":"Catalog products","Активные брони":"Active reservations","Товаров в корзинах":"Items in carts","Отзывы покупателей":"Customer reviews",
    "Активность бронирований":"Reservation activity","Последние 7 дней":"Last 7 days","Товары по категориям":"Products by category","Последние брони":"Recent reservations",
    "Активна":"Active","Истекла":"Expired","Пока нет броней":"No reservations yet","Закрыть":"Close"
  }
};

// Complete the translations for page copy and UI strings that were previously
// left in the source language when switching locales.
Object.assign(translations.ru, {
  "Auto Need — премиальные автозапчасти": "Auto Need — премиальные автозапчасти",
  "Каталог — Auto Need": "Каталог — Auto Need",
  "О нас — Auto Need": "О нас — Auto Need",
  "Контакты — Auto Need": "Контакты — Auto Need",
  "AUTO NEED · ВАШ АВТОМОБИЛЬ": "AUTO NEED · ВАШ АВТОМОБИЛЬ",
  "AUTO NEED / CATALOG": "AUTO NEED / КАТАЛОГ",
  "ABOUT AUTO NEED": "О КОМПАНИИ AUTO NEED",
  "Need help choosing?": "Нужна помощь с выбором?",
  "✓ Только проверенные детали": "✓ Только проверенные детали"
});
Object.assign(translations.ky, {
  "Auto Need — премиальные автозапчасти": "Auto Need — премиум унаа тетиктери",
  "Каталог — Auto Need": "Auto Need — каталог",
  "О нас — Auto Need": "Auto Need жөнүндө",
  "Контакты — Auto Need": "Auto Need байланыш маалыматы",
  "Премиум": "Премиум", "качество": "сапат", "Долгий": "Узак",
  "срок службы": "кызмат мөөнөтү", "Лучшая": "Мыкты", "поддержка": "колдоо",
  "Гарантия": "Кепилдик", "на товары": "товарларга", "Быстрая": "Тез", "доставка": "жеткирүү",
  "AUTO NEED · ВАШ АВТОМОБИЛЬ": "AUTO NEED · УНААҢЫЗ",
  "Смотреть все →": "Баарын көрүү →", "AUTO NEED / CATALOG": "AUTO NEED / КАТАЛОГ",
  "✓ Только проверенные детали": "✓ Текшерилген тетиктер гана", "ABOUT AUTO NEED": "AUTO NEED ЖӨНҮНДӨ",
  "Нужная деталь —": "Керектүү тетик —", "для каждого километра.": "ар бир чакырым үчүн.",
  "Ищите запчасти по названию или артикулу, сравнивайте варианты и обращайтесь к нам, если нужна помощь с выбором.": "Тетиктерди аталышы же артикулу боюнча издеп, варианттарды салыштырыңыз. Тандоого жардам керек болсо, бизге кайрылыңыз.",
  "Открыть каталог": "Каталогду ачуу",
  "Детали, которым": "Ишеним артса боло турган", "можно доверять.": "тетиктер.",
  "Мы помогаем водителям Кыргызстана поддерживать автомобили в идеальном состоянии.": "Кыргызстандагы айдоочуларга унааларын мыкты абалда кармоого жардам беребиз.",
  "Качество — это": "Сапат — бул", "уверенность.": "ишеним.",
  "Auto Need создан для тех, кто относится к своему автомобилю внимательно. Мы отбираем оригинальные и проверенные детали, чтобы вы получали не просто запчасть, а спокойствие за каждую поездку.": "Auto Need унаасына кам көргөн айдоочулар үчүн түзүлгөн. Ар бир сапарыңыз ишенимдүү болушу үчүн оригиналдуу жана текшерилген тетиктерди тандайбыз.",
  "Наши эксперты помогут подобрать совместимую деталь, а удобная доставка и понятные условия сделают покупку простой.": "Адистерибиз шайкеш тетикти тандоого жардам берет. Ыңгайлуу жеткирүү жана түшүнүктүү шарттар сатып алууну жеңилдетет.",
  "8 лет": "8 жыл", "Работаем только с брендами, которым доверяют профессионалы.": "Адистер ишенген бренддер менен гана иштейбиз.",
  "Прозрачные цены, реальные сроки и помощь на каждом шаге.": "Ачык баалар, так мөөнөттөр жана ар бир кадамда жардам.",
  "Подбираем детали так, чтобы автомобиль служил дольше.": "Унаа узагыраак кызмат кылышы үчүн тетиктерди туура тандайбыз.",
  "Свяжитесь": "Биз менен", "с нами.": "байланышыңыз.", "Поможем найти": "Керектүү тетикти",
  "правильную деталь.": "табууга жардам беребиз.", "+996 700 555 123": "+996 700 555 123",
  "hello@autoneed.kg": "hello@autoneed.kg", "Бишкек, ул. Киевская 115": "Бишкек, Киев көчөсү, 115",
  "Пн–Сб · 09:00–19:00": "Дүйшөмбү–Ишемби · 09:00–19:00", "Бишкек · Кыргызстан": "Бишкек · Кыргызстан",
  "Нужна помощь с выбором?": "Тандоого жардам керекпи?", "Связаться с нами": "Биз менен байланышуу",
  "Совместимость": "Шайкештиги", "Забронировать": "Брондоо", "Оценка": "Баалоо",
  "Пока нет броней": "Азырынча брондор жок", "Панель управления": "Башкаруу панели",
  "Демо-режим: данные сохраняются только в этом браузере.": "Демо режим: маалыматтар ушул браузерде гана сакталат.",
  "Товаров в каталоге": "Каталогдогу товарлар", "Активные брони": "Активдүү брондор",
  "Товаров в корзинах": "Себеттердеги товарлар", "Отзывы покупателей": "Кардарлардын пикирлери",
  "Активность бронирований": "Брондоо аракеттери", "Последние 7 дней": "Акыркы 7 күн",
  "Товары по категориям": "Категориялар боюнча товарлар", "Последние брони": "Акыркы брондор"
});
Object.assign(translations.en, {
  "Auto Need — премиальные автозапчасти": "Auto Need — Premium Auto Parts",
  "Каталог — Auto Need": "Catalog — Auto Need",
  "О нас — Auto Need": "About Us — Auto Need",
  "Контакты — Auto Need": "Contacts — Auto Need",
  "Премиум": "Premium", "качество": "quality", "Долгий": "Long",
  "срок службы": "service life", "Лучшая": "Best", "поддержка": "support",
  "Гарантия": "Warranty", "на товары": "on all products", "Быстрая": "Fast", "доставка": "delivery",
  "AUTO NEED · ВАШ АВТОМОБИЛЬ": "AUTO NEED · YOUR CAR", "Смотреть все →": "View all →",
  "AUTO NEED / CATALOG": "AUTO NEED / CATALOG", "✓ Только проверенные детали": "✓ Verified parts only",
  "Нужная деталь —": "The right part —", "для каждого километра.": "for every kilometer.",
  "Ищите запчасти по названию или артикулу, сравнивайте варианты и обращайтесь к нам, если нужна помощь с выбором.": "Search parts by name or SKU, compare your options, and contact us if you need help choosing.",
  "Открыть каталог": "Open catalog",
  "ABOUT AUTO NEED": "ABOUT AUTO NEED", "Детали, которым": "Parts you can", "можно доверять.": "trust.",
  "Мы помогаем водителям Кыргызстана поддерживать автомобили в идеальном состоянии.": "We help drivers in Kyrgyzstan keep their vehicles in excellent condition.",
  "Качество — это": "Quality means", "уверенность.": "confidence.",
  "Auto Need создан для тех, кто относится к своему автомобилю внимательно. Мы отбираем оригинальные и проверенные детали, чтобы вы получали не просто запчасть, а спокойствие за каждую поездку.": "Auto Need is for drivers who care about their vehicles. We select genuine, verified parts so every trip feels dependable.",
  "Наши эксперты помогут подобрать совместимую деталь, а удобная доставка и понятные условия сделают покупку простой.": "Our experts help you find compatible parts, while convenient delivery and clear terms make buying easy.",
  "8 лет": "8 years", "Работаем только с брендами, которым доверяют профессионалы.": "We work only with brands trusted by professionals.",
  "Прозрачные цены, реальные сроки и помощь на каждом шаге.": "Clear prices, realistic timelines, and help at every step.",
  "Подбираем детали так, чтобы автомобиль служил дольше.": "We choose parts that help your vehicle last longer.",
  "Свяжитесь": "Get in touch", "с нами.": "with us.", "Поможем найти": "We can help you find",
  "правильную деталь.": "the right part.", "Бишкек, ул. Киевская 115": "115 Kiev Street, Bishkek",
  "Пн–Сб · 09:00–19:00": "Mon–Sat · 09:00–19:00", "Бишкек · Кыргызстан": "Bishkek · Kyrgyzstan",
  "Нужна помощь с выбором?": "Need help choosing?", "Связаться с нами": "Contact us",
  "Совместимость": "Compatibility", "Забронировать": "Reserve", "Оценка": "Rating",
  "Пока нет броней": "No reservations yet", "Панель управления": "Dashboard",
  "Демо-режим: данные сохраняются только в этом браузере.": "Demo mode: data is saved only in this browser.",
  "Товаров в каталоге": "Catalog products", "Активные брони": "Active reservations",
  "Товаров в корзинах": "Items in carts", "Отзывы покупателей": "Customer reviews",
  "Активность бронирований": "Reservation activity", "Последние 7 дней": "Last 7 days",
  "Товары по категориям": "Products by category", "Последние брони": "Recent reservations"
});
Object.assign(translations.ru, {
  "Показать ещё": "Показать ещё", "Добавлено в корзину": "Добавлено в корзину",
  "Товар забронирован на 24 часа": "Товар забронирован на 24 часа", "Вы вошли в аккаунт": "Вы вошли в аккаунт",
  "Ваша корзина": "Ваша корзина", "Удалить": "Удалить", "Корзина пока пуста": "Корзина пока пуста",
  "Бронирование детали": "Бронирование детали", "Закрепим деталь за вами на 24 часа.": "Закрепим деталь за вами на 24 часа.",
  "Номер телефона": "Номер телефона", "Забронировать на 24 часа": "Забронировать на 24 часа"
});
Object.assign(translations.ky, {
  "Показать ещё": "Дагы көрсөтүү", "Добавлено в корзину": "Себетке кошулду",
  "Товар забронирован на 24 часа": "Товар 24 саатка брондолду", "Вы вошли в аккаунт": "Аккаунтка кирдиңиз",
  "Could not save the order. Please try again.": "Буйрутманы сактай алган жокпуз. Кайра аракет кылыңыз.",
  "Ваша корзина": "Себетиңиз", "Удалить": "Өчүрүү", "Корзина пока пуста": "Себет азырынча бош",
  "Бронирование детали": "Тетикти брондоо", "Закрепим деталь за вами на 24 часа.": "Тетик сиз үчүн 24 саатка сакталат.",
  "Номер телефона": "Телефон номери", "Забронировать на 24 часа": "24 саатка брондоо"
});
Object.assign(translations.en, {
  "Показать ещё": "Load more", "Добавлено в корзину": "Added to cart",
  "Товар забронирован на 24 часа": "Item reserved for 24 hours", "Вы вошли в аккаунт": "You are signed in",
  "Could not save the order. Please try again.": "Could not save the order. Please try again.",
  "Ваша корзина": "Your cart", "Удалить": "Remove", "Корзина пока пуста": "Your cart is empty",
  "Бронирование детали": "Reserve this part", "Закрепим деталь за вами на 24 часа.": "We will hold this part for you for 24 hours.",
  "Номер телефона": "Phone number", "Забронировать на 24 часа": "Reserve for 24 hours"
});
const profileTranslations = {
  ru: {
    "Профиль — Auto Need": "Профиль — Auto Need", "Главная": "Главная", "Каталог": "Каталог", "О нас": "О нас", "Контакты": "Контакты",
    "Вернуться в магазин": "Вернуться в магазин", "← Вернуться в магазин": "← Вернуться в магазин", "Мой профиль": "Мой профиль",
    "Управляйте личными данными и настройками входа.": "Управляйте личными данными и настройками входа.",
    "Личные данные": "Личные данные", "Имя и номер телефона для заказов.": "Имя и номер телефона для заказов.", "Имя": "Имя", "Телефон": "Телефон",
    "Сохранить данные": "Сохранить данные", "Изменить email": "Изменить email", "Введите текущий пароль, чтобы подтвердить изменение адреса.": "Введите текущий пароль, чтобы подтвердить изменение адреса.",
    "Новый email": "Новый email", "Текущий пароль": "Текущий пароль", "Обновить email": "Обновить email", "Изменить пароль": "Изменить пароль",
    "Для смены пароля подтвердите текущий и задайте новый.": "Для смены пароля подтвердите текущий и задайте новый.", "Новый пароль": "Новый пароль",
    "Повторите новый пароль": "Повторите новый пароль", "Обновить пароль": "Обновить пароль", "Выйти из аккаунта": "Выйти из аккаунта",
    "Данные профиля сохранены.": "Данные профиля сохранены.", "Email успешно изменен. Для входа используйте новый адрес.": "Email успешно изменен. Для входа используйте новый адрес.",
    "Пароль успешно изменен.": "Пароль успешно изменен.", "Новые пароли не совпадают.": "Новые пароли не совпадают.",
    "Неверный текущий пароль.": "Неверный текущий пароль.", "Этот email уже используется.": "Этот email уже используется.",
    "Email не изменился.": "Email не изменился.", "Введите корректный email.": "Введите корректный email.",
    "Введите имя длиной не более 80 символов.": "Введите имя длиной не более 80 символов.", "Введите корректный номер телефона.": "Введите корректный номер телефона.",
    "Пароль должен содержать от 8 до 128 символов.": "Пароль должен содержать от 8 до 128 символов.",
    "Не удалось сохранить данные. Попробуйте ещё раз.": "Не удалось сохранить данные. Попробуйте ещё раз."
  },
  ky: {
    "Профиль — Auto Need": "Профиль — Auto Need", "Главная": "Башкы бет", "Каталог": "Каталог", "О нас": "Биз жөнүндө", "Контакты": "Байланыш",
    "Вернуться в магазин": "Дүкөнгө кайтуу", "← Вернуться в магазин": "← Дүкөнгө кайтуу", "Мой профиль": "Менин профилим",
    "Управляйте личными данными и настройками входа.": "Жеке маалыматыңызды жана кирүү жөндөөлөрүн башкарыңыз.",
    "Личные данные": "Жеке маалыматтар", "Имя и номер телефона для заказов.": "Буйрутмалар үчүн атыңыз жана телефон номериңиз.", "Имя": "Аты", "Телефон": "Телефон",
    "Сохранить данные": "Маалыматты сактоо", "Изменить email": "Email дарегин өзгөртүү", "Введите текущий пароль, чтобы подтвердить изменение адреса.": "Email дарегин өзгөртүү үчүн учурдагы сырсөздү киргизиңиз.",
    "Новый email": "Жаңы email", "Текущий пароль": "Учурдагы сырсөз", "Обновить email": "Email дарегин жаңыртуу", "Изменить пароль": "Сырсөздү өзгөртүү",
    "Для смены пароля подтвердите текущий и задайте новый.": "Сырсөздү алмаштыруу үчүн учурдагы сырсөздү ырастап, жаңысын киргизиңиз.", "Новый пароль": "Жаңы сырсөз",
    "Повторите новый пароль": "Жаңы сырсөздү кайталаңыз", "Обновить пароль": "Сырсөздү жаңыртуу", "Выйти из аккаунта": "Аккаунттан чыгуу",
    "Данные профиля сохранены.": "Профиль маалыматы сакталды.", "Email успешно изменен. Для входа используйте новый адрес.": "Email ийгиликтүү өзгөрдү. Эми кирүү үчүн жаңы даректи колдонуңуз.",
    "Пароль успешно изменен.": "Сырсөз ийгиликтүү өзгөрдү.", "Новые пароли не совпадают.": "Жаңы сырсөздөр дал келген жок.",
    "Неверный текущий пароль.": "Учурдагы сырсөз туура эмес.", "Этот email уже используется.": "Бул email мурунтан колдонулууда.",
    "Email не изменился.": "Жаңы email учурдагы дарек менен бирдей.", "Введите корректный email.": "Туура email дарегин киргизиңиз.",
    "Введите имя длиной не более 80 символов.": "Атыңыз 80 белгиден ашпасын.", "Введите корректный номер телефона.": "Туура телефон номерин киргизиңиз.",
    "Пароль должен содержать от 8 до 128 символов.": "Сырсөз 8ден 128ге чейин белгиден турушу керек.",
    "Не удалось сохранить данные. Попробуйте ещё раз.": "Маалыматты сактоо мүмкүн болгон жок. Кайра аракет кылыңыз."
  },
  en: {
    "Профиль — Auto Need": "Profile — Auto Need", "Главная": "Home", "Каталог": "Catalog", "О нас": "About Us", "Контакты": "Contacts",
    "Вернуться в магазин": "Back to store", "← Вернуться в магазин": "← Back to store", "Мой профиль": "My profile",
    "Управляйте личными данными и настройками входа.": "Manage your personal details and sign-in settings.",
    "Личные данные": "Personal details", "Имя и номер телефона для заказов.": "Your name and phone number for orders.", "Имя": "Name", "Телефон": "Phone",
    "Сохранить данные": "Save details", "Изменить email": "Change email", "Введите текущий пароль, чтобы подтвердить изменение адреса.": "Enter your current password to confirm the email change.",
    "Новый email": "New email", "Текущий пароль": "Current password", "Обновить email": "Update email", "Изменить пароль": "Change password",
    "Для смены пароля подтвердите текущий и задайте новый.": "Confirm your current password and choose a new one.", "Новый пароль": "New password",
    "Повторите новый пароль": "Confirm new password", "Обновить пароль": "Update password", "Выйти из аккаунта": "Log out",
    "Данные профиля сохранены.": "Profile details saved.", "Email успешно изменен. Для входа используйте новый адрес.": "Email updated. Use the new address next time you sign in.",
    "Пароль успешно изменен.": "Password updated.", "Новые пароли не совпадают.": "The new passwords do not match.",
    "Неверный текущий пароль.": "The current password is incorrect.", "Этот email уже используется.": "This email is already in use.",
    "Email не изменился.": "Enter an email address different from the current one.", "Введите корректный email.": "Enter a valid email address.",
    "Введите имя длиной не более 80 символов.": "Enter a name with no more than 80 characters.", "Введите корректный номер телефона.": "Enter a valid phone number.",
    "Пароль должен содержать от 8 до 128 символов.": "Password must be 8 to 128 characters.",
    "Не удалось сохранить данные. Попробуйте ещё раз.": "Could not save your changes. Please try again."
  }
};
for (const language of Object.keys(profileTranslations)) Object.assign(translations[language], profileTranslations[language]);

let currentLanguage = localStorage.getItem("autoneed-language") || "ru";

Object.assign(translations.ky, {
  "Разделы": "Бөлүмдөр",
  "Категории запчастей": "Тетиктердин категориялары",
  "Наш адрес": "Дарегибиз",
  "Открыть в 2GIS ↗": "2GIS'те ачуу ↗",
  "Разделы сайта": "Сайттын бөлүмдөрү",
  "Категории каталога": "Каталог категориялары"
});
Object.assign(translations.en, {
  "Разделы": "Sections",
  "Категории запчастей": "Parts categories",
  "Наш адрес": "Our address",
  "Открыть в 2GIS ↗": "Open in 2GIS ↗",
  "Разделы сайта": "Site sections",
  "Категории каталога": "Catalog categories",
  "Бишкек, ул. Киевская 115": "Bishkek, 115 Kievskaya St",
  "Пн–Сб · 09:00–19:00": "Mon–Sat · 09:00–19:00"
});
Object.assign(translations.ky, {
  "ИИ-помощник Auto Need": "Auto Need AI жардамчысы",
  "Отвечаю только на кыргызском": "Жооптор жалаң кыргыз тилинде",
  "Напишите ваш вопрос...": "Сурооңузду жазыңыз...",
  "Открыть чат с AI": "AI жардамчыны ачуу",
  "Закрыть чат": "Чатты жабуу",
  "Ваш вопрос": "Сурооңуз",
  "Изменить язык": "Тилди өзгөртүү"
});
Object.assign(translations.en, {
  "ИИ-помощник Auto Need": "Auto Need AI assistant",
  "Отвечаю только на кыргызском": "Replies in Kyrgyz only",
  "Напишите ваш вопрос...": "Type your question...",
  "Открыть чат с AI": "Open AI chat",
  "Закрыть чат": "Close chat",
  "Ваш вопрос": "Your question",
  "Изменить язык": "Change language"
});

function translateText(text) {
  const source = String(text ?? "");
  const key = source.trim();
  const direct = translations[currentLanguage]?.[key] ?? adminTranslations[currentLanguage]?.[key];
  if (direct == null) return source;
  const leading = source.length - source.trimStart().length;
  const trailing = source.trimEnd().length;
  return `${source.slice(0, leading)}${direct}${source.slice(trailing)}`;
}

function translateSubtree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent.trim()) continue;
    node.originalText ??= node.textContent;
    node.textContent = translateText(node.originalText);
  }
  root.querySelectorAll?.("[placeholder]").forEach((element) => {
    element.dataset.originalPlaceholder ??= element.placeholder;
    element.placeholder = translateText(element.dataset.originalPlaceholder);
  });
  root.querySelectorAll?.("[aria-label]").forEach((element) => {
    element.dataset.originalAria ??= element.getAttribute("aria-label");
    element.setAttribute("aria-label", translateText(element.dataset.originalAria));
  });
}

function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("autoneed-language", lang);
  document.documentElement.lang = lang === "ky" ? "ky" : lang;
  const originalTitle = document.documentElement.dataset.originalTitle || document.title;
  document.documentElement.dataset.originalTitle = originalTitle;
  document.title = translateText(originalTitle);
  document.querySelectorAll("[data-language]").forEach((button) => { button.textContent = lang.toUpperCase(); });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (!node.textContent.trim()) return;
    if (!node.dataset?.original) {
      if (!node.originalText) node.originalText = node.textContent;
    }
  });
  nodes.forEach((node) => {
    const original = node.originalText ?? node.textContent;
    node.originalText = original;
    node.textContent = translateText(original);
  });
  document.querySelectorAll("[placeholder]").forEach((el) => {
    if (!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = el.placeholder;
    el.placeholder = translateText(el.dataset.originalPlaceholder);
  });
  document.querySelectorAll("[aria-label]").forEach((el) => {
    if (!el.dataset.originalAria) el.dataset.originalAria = el.getAttribute("aria-label");
    el.setAttribute("aria-label", translateText(el.dataset.originalAria));
  });
  filterProducts();
  updateAiChatQuota();
  document.documentElement.classList.remove("language-pending");
  closeLanguageMenu();
}

const BASE_PRODUCTS = [
  {id:"p8",name:"Тормозной диск Brembo",category:"Тормозная система",price:5340,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=480&q=70",description:"Равномерное рассеивание тепла и стабильная эффективность торможения для уверенного контроля.",compatibility:"Toyota Corolla, Camry"},
  {id:"p4",name:"Свечи зажигания NGK Laser",category:"Электрика",price:2150,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=480&q=70",description:"Иридиевые свечи обеспечивают стабильное зажигание, экономию топлива и лёгкий запуск двигателя.",compatibility:"Hyundai Solaris, Kia Rio"},
  {id:"p1",name:"Масляный фильтр Bosch Premium",category:"Расходники",price:890,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=480&q=70",description:"Фильтр премиум-класса очищает моторное масло от загрязнений и помогает продлить ресурс двигателя.",compatibility:"Toyota Camry, Corolla, RAV4"},
  {id:"p3",name:"Амортизатор передний KYB",category:"Подвеска",price:6890,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=480&q=70",description:"Газомасляный амортизатор обеспечивает устойчивость и комфорт даже на неровной дороге.",compatibility:"Toyota Camry 2012–2017"},
  {id:"p2",name:"Тормозные колодки Akebono",category:"Тормозная система",price:4250,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=480&q=70",description:"Тихое и уверенное торможение в любых погодных условиях.",compatibility:"Honda Accord, CR-V, Civic"},
  {id:"p9",name:"Аккумулятор Varta Blue",category:"Электрика",price:9200,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=480&q=70",description:"Надёжный запуск двигателя и стабильное питание бортовой электроники.",compatibility:"Большинство легковых автомобилей"},
  {id:"p5",name:"Воздушный фильтр Mann-Filter",category:"Расходники",price:1350,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=480&q=70",description:"Высокая степень фильтрации защищает двигатель от пыли.",compatibility:"Volkswagen Polo, Golf"},
  {id:"p6",name:"Комплект ремня ГРМ Gates",category:"Двигатель",price:7980,rating:0,reviews:0,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=480&q=70",description:"Комплект для точной синхронизации двигателя: ремень, ролики и крепёж.",compatibility:"Hyundai Tucson, Elantra"}
];

// Merge admin-added products and custom categories with the storefront catalog.
// Both are stored in localStorage so the admin and storefront stay in sync.
const CATEGORY_SLUG_TO_RU = {
  brakes: "Тормозная система", electrical: "Электрика",
  consumables: "Расходники", suspension: "Подвеска", engine: "Двигатель"
};
function loadAdminCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem("autoneed-categories") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(category => category && typeof category.key === "string" && typeof category.label === "string");
  } catch { return []; }
}
const adminCategories = loadAdminCategories();
const customCategoryLabels = new Map(adminCategories.map(category => [category.key, category.label]));
const categoryLabel = key => customCategoryLabels.get(key) || CATEGORY_SLUG_TO_RU[key] || key || "Расходники";
function loadAdminProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem("autoneed-admin-products") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.map(p => ({
      id:          p.id,
      name:        p.name || "",
      category:    categoryLabel(p.category),
      price:       Number(p.price) || 0,
      rating:      Number(p.rating) || 0,
      reviews:     Number(p.baseReviews) || 0,
      image:       p.image || "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=480&q=70",
      description: p.description || "",
      compatibility: p.compatibility || "—",
      inStock:     p.inStock !== false,
      _fromAdmin:  true
    }));
  } catch { return []; }
}
// Live-merged array: admin products shown first so they appear at top of catalog
const products = [...loadAdminProducts(), ...BASE_PRODUCTS];
const categories = [...new Set(["Все запчасти","Тормозная система","Электрика","Расходники","Подвеска","Двигатель",...adminCategories.map(category => category.label)])];
const page = document.documentElement.dataset.page;
const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem(`autoneed-${key}`)) ?? fallback; } catch { return fallback; } };
const put = (key, value) => localStorage.setItem(`autoneed-${key}`, JSON.stringify(value));
let cart = get("cart", []);
let wishlist = get("wishlist", []);
let user = get("user", null);
let bookings = get("bookings", []);
let filteredProducts = [...products];
const requestedCategory = new URLSearchParams(location.search).get("category");
let activeCategory = Object.prototype.hasOwnProperty.call(CATEGORY_SLUG_TO_RU, requestedCategory)
  ? CATEGORY_SLUG_TO_RU[requestedCategory]
  : "Все запчасти";

function getProductStats(product) {
  const reviews = get(`reviews-${product.id}`, []);
  if (!reviews.length) return {rating: product.rating, reviews: product.reviews};
  const sum = reviews.reduce((total, review) => total + review.rating, 0);
  const rating = (product.rating * product.reviews + sum) / (product.reviews + reviews.length);
  return {rating, reviews: product.reviews + reviews.length};
}

function money(value) {
  const locale = currentLanguage === "ky" ? "ky-KG" : currentLanguage === "en" ? "en-US" : "ru-RU";
  const currency = currentLanguage === "en" ? "KGS" : "сом";
  return `${new Intl.NumberFormat(locale).format(value)} ${currency}`;
}
function toast(message) { const el = document.createElement("div"); el.className = "toast"; el.textContent = message; document.body.append(el); setTimeout(() => el.remove(), 2500); }
function updateCounters() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = cart.reduce((sum, item) => sum + item.qty, 0); });
  document.querySelectorAll("[data-wishlist-count]").forEach((el) => { el.textContent = wishlist.length; });
}
function productCard(product, index) {
  const stats = getProductStats(product);
  const inCart = cart.some((item) => item.id === product.id);
  const inCartText = currentLanguage === "ky" ? "Себетте бар" : currentLanguage === "en" ? "Already in cart" : "Уже в корзине";
  return `<article class="product-card" data-product="${product.id}"><div class="product-image-wrap"><img class="product-image" src="${product.image}" alt="${translateText(product.name)}" loading="lazy" decoding="async"><span class="product-tag">${index < 3 ? (index === 0 ? "−15%" : index === 1 ? "−20%" : "TOP") : ""}</span><button class="product-heart ${wishlist.includes(product.id) ? "active" : ""}" data-wish="${product.id}" aria-label="${translateText("Избранное")}">${wishlist.includes(product.id) ? "♥" : "♡"}</button></div><div class="product-info"><h3 class="product-title">${translateText(product.name)}</h3><div class="product-rating"><span class="stars">★</span><strong>${stats.rating.toFixed(1)}</strong><span class="rating-count">(${stats.reviews})</span></div><div class="product-meta"><span class="product-price">${money(product.price)}</span><span class="stock">${translateText("В наличии")}</span></div><div class="product-actions"><button class="add-cart ${inCart ? "in-cart" : ""}" data-add="${product.id}">🛒 ${inCart ? inCartText : translateText("В корзину")}</button><button class="reserve-btn" data-reserve="${product.id}">${translateText("Бронь 24 ч")}</button></div></div></article>`;
}
const PRODUCT_BATCH_SIZE = 24;
function renderProducts(append = false) {
  const host = document.querySelector("[data-products]");
  if (!host) return;
  const limit = Number(host.dataset.limit || 0);
  const total = Math.min(limit || filteredProducts.length, filteredProducts.length);
  const start = append ? Number(host.dataset.renderedCount || 0) : 0;
  const end = Math.min(start + PRODUCT_BATCH_SIZE, total);
  const cards = filteredProducts.slice(start, end).map(productCard).join("");
  if (append) host.insertAdjacentHTML("beforeend", cards);
  else host.innerHTML = cards;
  host.dataset.renderedCount = String(end);
  if (!host.dataset.handlersBound) {
    host.dataset.handlersBound = "true";
    host.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add], [data-wish], [data-reserve]");
      if (button && host.contains(button)) {
        if (button.hasAttribute("data-add")) addCart(button.dataset.add);
        else if (button.hasAttribute("data-wish")) toggleWish(button.dataset.wish);
        else openReserve(button.dataset.reserve);
        return;
      }
      const card = event.target.closest("[data-product]");
      if (card && host.contains(card)) openProduct(card.dataset.product);
    });
  }
  let moreButton = host.nextElementSibling;
  if (!moreButton?.matches("[data-load-more]")) {
    moreButton = document.createElement("button");
    moreButton.type = "button";
    moreButton.className = "gold-button load-more-button";
    moreButton.dataset.loadMore = "";
    moreButton.textContent = translateText("Показать ещё");
    moreButton.addEventListener("click", () => renderProducts(true));
    host.after(moreButton);
  }
  moreButton.hidden = end >= total;
  updateCounters();
}
function renderCategories() {
  const host = document.querySelector("[data-categories]");
  if (!host) return;
  host.replaceChildren(...categories.map(category => {
    const button = document.createElement("button");
    button.className = activeCategory === category ? "active" : "";
    button.dataset.category = category;
    button.textContent = translateText(category);
    return button;
  }));
  if (!host.dataset.handlersBound) {
    host.dataset.handlersBound = "true";
    host.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button || !host.contains(button)) return;
      activeCategory = button.dataset.category;
      filterProducts();
    });
  }
}
function filterProducts() {
  const query = (document.querySelector("[data-search]")?.value || "").toLowerCase();
  filteredProducts = products.filter((product) => (activeCategory === "Все запчасти" || product.category === activeCategory) && `${product.name} ${product.category}`.toLowerCase().includes(query));
  const sort = document.querySelector("[data-sort]")?.value;
  if (sort === "low") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "high") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);
  const result = document.querySelector("[data-results]");
  if (result) result.textContent = currentLanguage === "en"
    ? `${filteredProducts.length} products`
    : currentLanguage === "ky" ? `${filteredProducts.length} товар` : `${filteredProducts.length} товаров`;
  renderCategories(); renderProducts();
}
function addCart(id) {
  const item = cart.find((entry) => entry.id === id);
  if (item) item.qty += 1; else cart.push({id, qty: 1});
  put("cart", cart); updateCounters(); renderProducts(); toast(translateText("Добавлено в корзину"));
}
function toggleWish(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
  put("wishlist", wishlist);
  document.querySelectorAll("[data-wish]").forEach((button) => {
    if (button.dataset.wish === id) {
      button.classList.toggle("active", wishlist.includes(id));
      button.textContent = wishlist.includes(id) ? "♥" : "♡";
    }
  });
  updateCounters();
}
function openOverlay(content, className = "modal") {
  const overlay = document.createElement("div"); overlay.className = "overlay";
  const panel = document.createElement("section"); panel.className = className; panel.innerHTML = content;
  translateSubtree(panel);
  overlay.append(panel); overlay.addEventListener("click", (event) => { if (event.target === overlay) overlay.remove(); });
  panel.querySelector("[data-close]")?.addEventListener("click", () => overlay.remove());
  document.body.append(overlay); return panel;
}
function openProduct(id) {
  const product = products.find((entry) => entry.id === id); if (!product) return;
  const stats = getProductStats(product);
  const userReviews = get(`reviews-${id}`, []);
  const reviewRows = userReviews.length
    ? userReviews.slice().reverse().map((review) => `<div class="review-row"><strong>${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</strong><p>${review.text}</p></div>`).join("")
    : `<div class="empty-review">${translateText("Пока нет отзывов")}</div>`;
  const panel = openOverlay(`<div class="panel-heading"><div><small>${escapeHtml(translateText(product.category))} · ${product.id.toUpperCase()}</small><h2>${translateText("О товаре")}</h2></div><button class="close-button" data-close>×</button></div><div class="product-detail"><img class="detail-image" src="${product.image}" alt="${translateText(product.name)}"><div class="detail-copy"><h2>${translateText(product.name)}</h2><div class="detail-price">${money(product.price)}</div><p>${translateText(product.description)}</p><p><strong>${translateText("Совместимость")}:</strong> ${product.compatibility}</p><div class="detail-actions"><button class="gold-button" data-modal-add>${translateText("В корзину")}</button><button class="outline-button" data-modal-reserve>${translateText("Забронировать")}</button></div></div><section class="reviews"><h3>${translateText("Отзывы")} (${stats.reviews})</h3><p class="muted">${translateText("Средняя оценка")}: <span class="stars">${"★".repeat(Math.round(stats.rating))}${"☆".repeat(5 - Math.round(stats.rating))}</span> ${stats.rating.toFixed(1)}</p><div class="review-list">${reviewRows}</div><form class="review-input" data-review-form><div class="review-stars" aria-label="${translateText("Оценка")}"><button type="button" data-rating="1">☆</button><button type="button" data-rating="2">☆</button><button type="button" data-rating="3">☆</button><button type="button" data-rating="4">☆</button><button type="button" data-rating="5">☆</button></div><input name="review" placeholder="${translateText("Поделитесь впечатлениями...")}" required><button class="gold-button">${translateText("Отправить")}</button></form></section></div>`);
  panel.querySelector("[data-modal-add]").addEventListener("click", () => addCart(id));
  panel.querySelector("[data-modal-reserve]").addEventListener("click", () => { panel.closest(".overlay").remove(); openReserve(id); });
  let selectedRating = 0;
  panel.querySelectorAll("[data-rating]").forEach((button) => button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.rating);
    panel.querySelectorAll("[data-rating]").forEach((star) => {
      const value = Number(star.dataset.rating);
      star.textContent = value <= selectedRating ? "★" : "☆";
      star.classList.toggle("selected", value <= selectedRating);
    });
  }));
  panel.querySelector("[data-review-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!user) { toast(translateText("Войдите, чтобы оставить отзыв")); return; }
    if (!selectedRating) { toast(translateText("Выберите оценку")); return; }
    const text = new FormData(event.currentTarget).get("review").trim();
    if (!text) return;
    const reviews = get(`reviews-${id}`, []);
    reviews.push({rating: selectedRating, text, email: user.email || "", name: user.name || "", createdAt: Date.now()});
    put(`reviews-${id}`, reviews);
    panel.closest(".overlay").remove();
    toast(translateText("Спасибо за отзыв!"));
    renderProducts();
  });
}
function openReserve(id) {
  const product = products.find((entry) => entry.id === id); if (!product) return;
  const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>Бронирование детали</h2></div><button class="close-button" data-close>×</button></div><p class="muted">Закрепим «${product.name}» за вами на 24 часа.</p><form class="form-stack" data-reserve-form><label>Номер телефона<input name="phone" type="tel" placeholder="+996 700 000 000" required></label><button class="gold-button">Забронировать на 24 часа</button></form>`);
  panel.querySelector("[data-reserve-form]").addEventListener("submit", (event) => { event.preventDefault(); bookings = get("bookings", []); bookings.push({id, email: user?.email || "", phone: new FormData(event.currentTarget).get("phone"), name: product.name, until: Date.now() + 86400000}); put("bookings", bookings); panel.closest(".overlay").remove(); toast(translateText("Товар забронирован на 24 часа")); });
}
function openCart() {
  const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>Ваша корзина</h2></div><button class="close-button" data-close>×</button></div><div class="drawer-content">${cart.length ? cart.map((item) => { const p = products.find((product) => product.id === item.id); return `<div class="cart-row"><img src="${p.image}" alt=""><div class="cart-product"><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity"><button data-minus="${p.id}">−</button>${item.qty}<button data-plus="${p.id}">+</button></div></div><div class="cart-end">${money(p.price * item.qty)}<button class="remove-button" data-remove="${p.id}">Удалить</button></div></div>`; }).join("") : `<div class="empty-panel">Корзина пока пуста</div>`}</div>`);
  if (cart.length) {
    const checkout = document.createElement("form");
    checkout.className = "form-stack checkout-form";
    const orderButtonText = currentLanguage === "ky" ? "Буйрутманы жөнөтүү" : currentLanguage === "en" ? "Place order" : "Оформить заказ";
    checkout.innerHTML = `<label>${translateText("Ваше имя")}<input name="name" autocomplete="name" maxlength="120" required></label><label>${translateText("Телефон")}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" required></label><button class="gold-button full-button" type="submit">${orderButtonText}</button><p class="muted" data-order-status role="status" aria-live="polite"></p>`;
    translateSubtree(checkout);
    panel.append(checkout);
    checkout.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = checkout.querySelector("button[type='submit']");
      const status = checkout.querySelector("[data-order-status]");
      submitButton.disabled = true;
      status.textContent = "";
      const formData = new FormData(checkout);
      const items = cart.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        return product ? { id: product.id, name: product.name, price: product.price, qty: item.qty } : null;
      }).filter(Boolean);
      try {
        const response = await fetch(apiUrl("/api/orders"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: formData.get("name"), phone: formData.get("phone"), email: user?.email || "", items }),
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.message || "Order could not be saved.");
        const savedOrders = get("orders", []);
        savedOrders.unshift({number: result.order.number, created: result.order.created, name: formData.get("name"), phone: formData.get("phone"), email: user?.email || "", items, total: items.reduce((sum, item) => sum + item.price * item.qty, 0), status: "new"});
        put("orders", savedOrders);
        cart = [];
        put("cart", cart);
        panel.closest(".overlay").remove();
        updateCounters();
        toast(currentLanguage === "ky" ? "Буйрутма кабыл алынды" : currentLanguage === "en" ? "Order received" : `Заказ №${result.order.number} принят`);
      } catch (error) {
        status.textContent = translateText(error.message || "Could not save the order. Please try again.");
        submitButton.disabled = false;
      }
    });
  }
  panel.querySelectorAll("[data-plus]").forEach((button) => button.addEventListener("click", () => { addCart(button.dataset.plus); panel.closest(".overlay").remove(); openCart(); }));
  panel.querySelectorAll("[data-minus]").forEach((button) => button.addEventListener("click", () => { const item = cart.find((entry) => entry.id === button.dataset.minus); item.qty -= 1; cart = cart.filter((entry) => entry.qty > 0); put("cart", cart); panel.closest(".overlay").remove(); openCart(); updateCounters(); }));
  panel.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => { cart = cart.filter((entry) => entry.id !== button.dataset.remove); put("cart", cart); panel.closest(".overlay").remove(); openCart(); updateCounters(); }));
}
function openWishlist() {
  const wishProducts = wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
  const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>${translateText("Избранное")}</h2></div><button class="close-button" data-close>×</button></div><div class="drawer-content">${wishProducts.length ? wishProducts.map((product) => `<div class="wish-row" data-wish-product="${product.id}"><img src="${product.image}" alt="${translateText(product.name)}"><div><strong>${translateText(product.name)}</strong><small>${money(product.price)}</small><button class="wish-add-cart" type="button" data-wish-add="${product.id}">${translateText("В корзину")}</button></div><button type="button" data-wish-remove="${product.id}" aria-label="${translateText("Удалить")}">×</button></div>`).join("") : `<div class="empty-panel">${translateText("В избранном пока ничего нет")}</div>`}</div>`, "drawer");
  panel.querySelectorAll("[data-wish-product]").forEach((row) => row.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    const id = row.dataset.wishProduct;
    panel.closest(".overlay").remove();
    openProduct(id);
  }));
  panel.querySelectorAll("[data-wish-add]").forEach((button) => button.addEventListener("click", () => addCart(button.dataset.wishAdd)));
  panel.querySelectorAll("[data-wish-remove]").forEach((button) => button.addEventListener("click", () => {
    toggleWish(button.dataset.wishRemove);
    panel.closest(".overlay").remove();
    openWishlist();
  }));
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function openAdmin() {
  const activeBookings = bookings.filter((booking) => booking.until > Date.now());
  const cartItems = Array.isArray(cart) ? cart.reduce((total, item) => total + Number(item.qty || 0), 0) : 0;
  const reviewCount = products.reduce((total, product) => {
    const reviews = get(`reviews-${product.id}`, []);
    return total + (Array.isArray(reviews) ? reviews.length : 0);
  }, 0);
  const locale = currentLanguage === "en" ? "en-US" : currentLanguage === "ky" ? "ky-KG" : "ru-RU";
  const activity = Array.from({length: 7}, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const count = bookings.filter((booking) => {
      const created = new Date(Number(booking.until) - 86400000);
      return !Number.isNaN(created.getTime()) && created.toDateString() === date.toDateString();
    }).length;
    return {date, count};
  });
  const chartWidth = 640;
  const chartHeight = 210;
  const chartPadding = 24;
  const maxActivity = Math.max(1, ...activity.map((day) => day.count));
  const chartPoints = activity.map((day, index) => {
    const x = chartPadding + index * (chartWidth - chartPadding * 2) / (activity.length - 1);
    const y = chartHeight - chartPadding - day.count / maxActivity * (chartHeight - chartPadding * 2);
    return {x, y};
  });
  const linePoints = chartPoints.map((point) => `${point.x},${point.y}`).join(" ");
  const areaPoints = `${chartPadding},${chartHeight - chartPadding} ${linePoints} ${chartWidth - chartPadding},${chartHeight - chartPadding}`;
  const categoryColors = ["#f07836", "#617b49", "#bd7253", "#8b7651", "#c89b3c"];
  const categoryRows = categories.slice(1).map((category, index) => ({
    category,
    count: products.filter((product) => product.category === category).length,
    color: categoryColors[index % categoryColors.length]
  }));
  let percentage = 0;
  const donutStops = categoryRows.map((entry) => {
    const start = percentage;
    percentage += products.length ? entry.count / products.length * 100 : 0;
    return `${entry.color} ${start}% ${percentage}%`;
  });
  const categoryStyle = products.length
    ? `background:conic-gradient(${donutStops.join(",")})`
    : "background:var(--line)";
  const recentBookings = [...bookings].sort((a, b) => Number(b.until) - Number(a.until)).slice(0, 5);
  const bookingRows = recentBookings.length
    ? recentBookings.map((booking) => {
      const product = products.find((entry) => entry.id === booking.id);
      const active = booking.until > Date.now();
      const endDate = Number(booking.until);
      const dateText = Number.isNaN(endDate) ? "" : new Date(endDate).toLocaleString(locale, {dateStyle: "short", timeStyle: "short"});
      return `<div class="admin-booking-row"><span><strong>${escapeHtml(product?.name || booking.name || booking.id)}</strong><small>${escapeHtml(booking.phone || "")} · ${escapeHtml(dateText)}</small></span><b class="${active ? "active" : ""}">${translateText(active ? "Активна" : "Истекла")}</b></div>`;
    }).join("")
    : `<div class="empty-panel">${translateText("Пока нет броней")}</div>`;
  const dashboardContent = `
    <div class="admin-heading">
      <div><small class="section-kicker">AUTO NEED / ADMIN</small><h2>ADMIN</h2><p>${translateText("Панель управления")} · ${translateText("Демо-режим: данные сохраняются только в этом браузере.")}</p></div>
    </div>
    <div class="admin-stat-grid">
      <article class="admin-stat"><span>${translateText("Товаров в каталоге")}</span><strong>${products.length}</strong><i>◇</i></article>
      <article class="admin-stat"><span>${translateText("Активные брони")}</span><strong>${activeBookings.length}</strong><i>◷</i></article>
      <article class="admin-stat"><span>${translateText("Товаров в корзинах")}</span><strong>${cartItems}</strong><i>＋</i></article>
      <article class="admin-stat"><span>${translateText("Отзывы покупателей")}</span><strong>${reviewCount}</strong><i>☆</i></article>
    </div>
    <div class="admin-dashboard-grid">
      <section class="admin-card admin-activity-card">
        <div class="admin-card-heading"><h3>${translateText("Активность бронирований")}</h3><span>${translateText("Последние 7 дней")}</span></div>
        <svg class="admin-chart" viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-label="${translateText("Активность бронирований")}">
          ${[0, 1, 2, 3].map((line) => {
            const y = chartPadding + line * (chartHeight - chartPadding * 2) / 3;
            return `<line x1="${chartPadding}" y1="${y}" x2="${chartWidth - chartPadding}" y2="${y}" class="admin-chart-grid"/>`;
          }).join("")}
          <polygon points="${areaPoints}" class="admin-chart-area"/>
          <polyline points="${linePoints}" class="admin-chart-line"/>
          ${chartPoints.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="3" class="admin-chart-dot"/>`).join("")}
          ${activity.map((day, index) => `<text x="${chartPoints[index].x}" y="${chartHeight - 4}" text-anchor="middle">${day.date.toLocaleDateString(locale, {day: "2-digit", month: "2-digit"})}</text>`).join("")}
        </svg>
      </section>
      <section class="admin-card admin-category-card">
        <div class="admin-card-heading"><h3>${translateText("Товары по категориям")}</h3></div>
        <div class="admin-category-content">
          <div class="admin-donut" style="${categoryStyle}"><span>${products.length}</span></div>
          <div class="admin-category-list">${categoryRows.map((entry) => `<div><i style="--category-color:${entry.color}"></i><span>${escapeHtml(translateText(entry.category))}</span><strong>${entry.count}</strong></div>`).join("")}</div>
        </div>
      </section>
    </div>
    <section class="admin-card admin-bookings-card">
      <div class="admin-card-heading"><h3>${translateText("Последние брони")}</h3></div>
      <div class="admin-booking-list">${bookingRows}</div>
    </section>
  `;
  const adminPage = document.querySelector("[data-admin-page]");
  if (adminPage) {
    adminPage.innerHTML = `<section class="admin-dashboard">${dashboardContent}</section>`;
  }
}
const authCopy = {
  ru: {title:"Добро пожаловать",login:"Войти",register:"Регистрация",email:"Email",password:"Пароль",newPassword:"Новый пароль",confirmPassword:"Повторите пароль",createAccount:"Создать аккаунт",forgot:"Забыли пароль?",sendCode:"Отправить код",code:"Код из Telegram или email",verifyCode:"Проверить код",resetPassword:"Изменить пароль",back:"Назад ко входу",emailSent:"Если аккаунт существует, код отправлен на почту.",passwordChanged:"Пароль изменён. Теперь войдите с новым паролем.",logout:"Выйти",signedIn:"Вы вошли как",invalidEmail:"Введите корректный email.",weakPassword:"Пароль должен содержать не менее 8 символов.",passwordMismatch:"Пароли не совпадают.",invalidCredentials:"Неверный email или пароль.",emailExists:"Этот email уже зарегистрирован.",emailConfig:"Отправка email не настроена. Обратитесь к администратору.",codeExpired:"Код истёк. Запросите новый.",invalidCode:"Неверный код.",tryLater:"Подождите минуту перед повторной отправкой.",serverError:"Сервер временно недоступен. Попробуйте позже."},
  ky: {title:"Кош келиңиз",login:"Кирүү",register:"Катталуу",email:"Электрондук почта",password:"Сырсөз",newPassword:"Жаңы сырсөз",confirmPassword:"Сырсөздү кайталаңыз",createAccount:"Аккаунт түзүү",forgot:"Сырсөздү унуттуңузбу?",sendCode:"Код жөнөтүү",code:"Telegram же email коду",verifyCode:"Кодду текшерүү",resetPassword:"Сырсөздү өзгөртүү",back:"Кирүүгө кайтуу",emailSent:"Эгер аккаунт бар болсо, код email’ге жөнөтүлдү.",passwordChanged:"Сырсөз өзгөрдү. Жаңы сырсөз менен кириңиз.",logout:"Чыгуу",signedIn:"Аккаунт",invalidEmail:"Туура email дарегин жазыңыз.",weakPassword:"Сырсөз кеминде 8 белгиден турушу керек.",passwordMismatch:"Сырсөздөр дал келген жок.",invalidCredentials:"Email же сырсөз туура эмес.",emailExists:"Бул email катталган.",emailConfig:"Email жөнөтүү туураланган эмес. Администраторго кайрылыңыз.",codeExpired:"Коддун мөөнөтү өттү. Жаңы код сураңыз.",invalidCode:"Код туура эмес.",tryLater:"Кайра жөнөтүүдөн мурда бир мүнөт күтүңүз.",serverError:"Сервер убактылуу жеткиликсиз. Кийин аракет кылыңыз."},
  en: {title:"Welcome",login:"Sign in",register:"Register",email:"Email",password:"Password",newPassword:"New password",confirmPassword:"Confirm password",createAccount:"Create account",forgot:"Forgot password?",sendCode:"Send code",code:"Telegram or email code",verifyCode:"Verify code",resetPassword:"Change password",back:"Back to sign in",emailSent:"If the account exists, a code has been sent to the email.",passwordChanged:"Password changed. Sign in with your new password.",logout:"Log out",signedIn:"Signed in as",invalidEmail:"Enter a valid email address.",weakPassword:"Password must be at least 8 characters.",passwordMismatch:"Passwords do not match.",invalidCredentials:"Incorrect email or password.",emailExists:"This email is already registered.",emailConfig:"Email delivery is not configured. Contact the administrator.",codeExpired:"Code expired. Request another.",invalidCode:"Incorrect code.",tryLater:"Wait a minute before requesting another code.",serverError:"Server temporarily unavailable. Try again later."}
};
Object.assign(authCopy.ru, {
  emailSent: "Если аккаунт существует, код отправлен в привязанный Telegram или на почту.",
  emailConfig: "Способ восстановления не настроен. Привяжите Telegram в профиле или обратитесь в поддержку."
});
Object.assign(authCopy.ky, {
  emailSent: "Эгер аккаунт бар болсо, код байланыштырылган Telegram'га же email'ге жөнөтүлдү.",
  emailConfig: "Калыбына келтирүү ыкмасы туураланган эмес. Профилде Telegram байланыштырыңыз же колдоого кайрылыңыз."
});
Object.assign(authCopy.en, {
  emailSent: "If the account exists, the code was sent to its linked Telegram or email.",
  emailConfig: "No recovery method is configured. Link Telegram in your profile or contact support."
});
const recoveryCopy = {
  ru: {hint:"Код отправляется в привязанный Telegram. Если он не привязан или отправка не удалась, используется email (если настроен). Проверьте также папку «Спам».",resend:"Отправить код повторно",resent:"Если аккаунт существует, новый код отправлен."},
  ky: {hint:"Код байланыштырылган Telegram'га жөнөтүлөт. Ал байланыша элек болсо же жөнөтүү ишке ашпаса, email колдонулат (эгер ал жөндөлсө). «Спам» папкасын да текшериңиз.",resend:"Кодду кайра жөнөтүү",resent:"Аккаунт бар болсо, жаңы код жөнөтүлдү."},
  en: {hint:"The code goes to the linked Telegram. If Telegram is not linked or delivery fails, email is used if configured. Check Spam too.",resend:"Resend code",resent:"If the account exists, a new code has been sent."},
};

function enhancePasswordInputs(root) {
  root.querySelectorAll('input[type="password"]').forEach(input => {
    if (input.parentElement?.classList.contains("password-input-wrap")) return;
    const wrap = document.createElement("span");
    wrap.className = "password-input-wrap";
    input.before(wrap);
    wrap.append(input);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "password-visibility-toggle";
    toggle.setAttribute("aria-label", currentLanguage === "ky" ? "Сырсөздү көрсөтүү" : currentLanguage === "en" ? "Show password" : "Показать пароль");
    toggle.setAttribute("aria-pressed", "false");
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
    toggle.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.setAttribute("aria-pressed", String(show));
      toggle.setAttribute("aria-label", show
        ? (currentLanguage === "ky" ? "Сырсөздү жашыруу" : currentLanguage === "en" ? "Hide password" : "Скрыть пароль")
        : (currentLanguage === "ky" ? "Сырсөздү көрсөтүү" : currentLanguage === "en" ? "Show password" : "Показать пароль"));
    });
    wrap.append(toggle);
  });
}

function profileNameFromEmail(email) {
  return String(email || "").split("@")[0].replace(/[._-]+/g, " ").trim().split(/\s+/).filter(Boolean)
    .map(part => part.charAt(0).toLocaleUpperCase() + part.slice(1)).join(" ");
}

function openAuthV2() {
  const t = authCopy[currentLanguage] || authCopy.ru;
  if (user?.email) {
    const profileText = {
      ru: { title:"Мой профиль", name:"Имя", email:"Электронная почта", phone:"Телефон", save:"Сохранить профиль", saved:"Профиль сохранён", settings:"Настройки", language:"Язык сайта", theme:"Оформление", light:"Светлая", dark:"Тёмная", logout:t.logout },
      ky: { title:"Менин профилим", name:"Атыңыз", email:"Электрондук почта", phone:"Телефон", save:"Профилди сактоо", saved:"Профиль сакталды", settings:"Жөндөөлөр", language:"Сайттын тили", theme:"Көрүнүшү", light:"Жарык", dark:"Караңгы", logout:t.logout },
      en: { title:"My profile", name:"Name", email:"Email", phone:"Phone", save:"Save profile", saved:"Profile saved", settings:"Settings", language:"Site language", theme:"Appearance", light:"Light", dark:"Dark", logout:t.logout },
    }[currentLanguage] || { title:"Мой профиль", name:"Имя", email:"Электронная почта", phone:"Телефон", save:"Сохранить профиль", saved:"Профиль сохранён", settings:"Настройки", language:"Язык сайта", theme:"Оформление", light:"Светлая", dark:"Тёмная", logout:t.logout };
    const displayName = user.name && user.name !== user.email ? user.name : profileNameFromEmail(user.email);
    const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part.charAt(0).toLocaleUpperCase()).join("") || "A";
    const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>${profileText.title}</h2></div><button class="close-button" data-close aria-label="Close">×</button></div><div class="profile-summary"><span class="profile-avatar" aria-hidden="true">${escapeHtml(initials)}</span><div><strong>${escapeHtml(displayName)}</strong><small>${escapeHtml(user.email)}</small></div></div><form class="form-stack profile-form" data-profile-form><label>${profileText.name}<input name="name" type="text" autocomplete="name" value="${escapeHtml(displayName)}" required maxlength="80"></label><label>${profileText.email}<input name="email" type="email" value="${escapeHtml(user.email)}" readonly></label><label>${profileText.phone}<input name="phone" type="tel" autocomplete="tel" value="${escapeHtml(user.phone || "")}" maxlength="32"></label><button class="gold-button full-button" type="submit">${profileText.save}</button></form><button class="link-btn profile-logout" type="button" data-auth-action="logout">${profileText.logout}</button>`);
    panel.addEventListener("submit", event => {
      if (!event.target.matches("[data-profile-form]")) return;
      event.preventDefault();
      const data = new FormData(event.target);
      user = { ...user, name: String(data.get("name") || "").trim(), phone: String(data.get("phone") || "").trim() };
      put("user", user);
      toast(profileText.saved);
      panel.querySelector(".profile-summary strong").textContent = user.name;
      panel.querySelector(".profile-avatar").textContent = user.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part.charAt(0).toLocaleUpperCase()).join("");
    });
    panel.addEventListener("click", event => { if (event.target.closest("[data-auth-action='logout']")) { user=null; put("user",null); panel.closest(".overlay").remove(); toast(t.logout); } });
    return;
  }
  const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>${t.title}</h2></div><button class="close-button" data-close>×</button></div><div data-auth-content></div>`);
  let mode="login",email="",resetToken="";
  const render=(message="")=>{
    const content=panel.querySelector("[data-auth-content]");
    const tabs=`<div class="auth-tabs"><button type="button" data-auth-action="login" class="${mode==="login"?"active":""}">${t.login}</button><button type="button" data-auth-action="register" class="${mode==="register"?"active":""}">${t.register}</button></div>`;
    if(mode==="login"||mode==="register") content.innerHTML=`${tabs}<form class="form-stack" data-auth-form><label>${t.email}<input name="email" type="email" autocomplete="email" value="${escapeHtml(email)}" required></label><label>${t.password}<input name="password" type="password" autocomplete="${mode==="login"?"current-password":"new-password"}" minlength="8" required></label><button class="gold-button full-button" type="submit">${mode==="register"?t.createAccount:t.login}</button>${mode==="login"?`<button type="button" class="link-btn" data-auth-action="forgot">${t.forgot}</button>`:""}</form>`;
    else if(mode==="forgot-email") content.innerHTML=`<form class="form-stack" data-auth-form><p>${t.forgot}</p><label>${t.email}<input name="email" type="email" autocomplete="email" value="${escapeHtml(email)}" required></label><button class="gold-button full-button" type="submit">${t.sendCode}</button><button type="button" class="link-btn" data-auth-action="back">${t.back}</button></form>`;
    else if(mode==="forgot-code") content.innerHTML=`<form class="form-stack" data-auth-form><p>${t.emailSent}</p><p class="auth-message">${recoveryCopy[currentLanguage]?.hint||recoveryCopy.ru.hint}</p><label>${t.email}<input name="email" type="email" value="${escapeHtml(email)}" readonly></label><label>${t.code}<input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required></label><button class="gold-button full-button" type="submit">${t.verifyCode}</button><button type="button" class="link-btn" data-auth-action="resend">${recoveryCopy[currentLanguage]?.resend||recoveryCopy.ru.resend}</button><button type="button" class="link-btn" data-auth-action="back">${t.back}</button></form>`;
    else content.innerHTML=`<form class="form-stack" data-auth-form><label>${t.newPassword}<input name="password" type="password" minlength="8" autocomplete="new-password" required></label><label>${t.confirmPassword}<input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></label><button class="gold-button full-button" type="submit">${t.resetPassword}</button></form>`;
    enhancePasswordInputs(content);
    if(message) content.insertAdjacentHTML("beforeend",`<p class="auth-message" role="status">${escapeHtml(message)}</p>`);
  };
  render();
  panel.addEventListener("click",async event=>{
    const action=event.target.closest("[data-auth-action]")?.dataset.authAction;
    if(event.target.closest("[data-close]")){panel.closest(".overlay").remove();return;}
    if(action==="logout"){user=null;put("user",null);panel.closest(".overlay").remove();toast(t.logout);return;}
    if(action==="login"||action==="register"){mode=action;render();}
    if(action==="forgot"){email=panel.querySelector('[name="email"]')?.value.trim()||"";mode="forgot-email";render();}
    if(action==="back"){mode="login";render();}
    if(action==="resend"){
      try{
        const response=await fetch(apiUrl("/api/auth/password/forgot"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
        const result=await response.json();if(!response.ok)throw new Error(result.error||"SERVER_ERROR");
        render(recoveryCopy[currentLanguage]?.resent||recoveryCopy.ru.resent);
      }catch(error){
        const message=error.message==="EMAIL_NOT_CONFIGURED"?t.emailConfig:error.message==="TRY_LATER"?t.tryLater:t.serverError;
        render(message);
      }
    }
  });
  panel.addEventListener("submit",async event=>{
    const form=event.target.closest("[data-auth-form]");if(!form)return;event.preventDefault();
    const data=Object.fromEntries(new FormData(form));email=String(data.email||email).trim().toLowerCase();
    const submit=form.querySelector("button[type='submit']");if(submit)submit.disabled=true;
    try{
      let response,result;
      if(mode==="login"||mode==="register"){
        response=await fetch(apiUrl(`/api/auth/${mode}`),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password:data.password})});result=await response.json();if(!response.ok)throw new Error(result.error||"SERVER_ERROR");
        const savedProfile = get("user", null);
        const sameUser = savedProfile?.email === result.user.email;
        user={...(sameUser ? savedProfile : {}),email:result.user.email,name:result.user.name || (sameUser && savedProfile.name && savedProfile.name !== savedProfile.email ? savedProfile.name : profileNameFromEmail(result.user.email)),phone:result.user.phone ?? (sameUser ? savedProfile.phone || "" : ""),telegramLinked:Boolean(result.user.telegramLinked)};put("user",user);panel.closest(".overlay").remove();if(mode==="register")location.href="profile.html";else toast(t.login);return;
      }
      if(mode==="forgot-email"){
        response=await fetch(apiUrl("/api/auth/password/forgot"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});result=await response.json();if(!response.ok)throw new Error(result.error||"SERVER_ERROR");mode="forgot-code";render();return;
      }
      if(mode==="forgot-code"){
        response=await fetch(apiUrl("/api/auth/password/verify-code"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,code:data.code})});result=await response.json();if(!response.ok)throw new Error(result.error||"INVALID_CODE");resetToken=result.resetToken;mode="forgot-new";render();return;
      }
      if(data.password!==data.confirmPassword)throw new Error("PASSWORD_MISMATCH");
      response=await fetch(apiUrl("/api/auth/password/reset"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,resetToken,password:data.password})});result=await response.json();if(!response.ok)throw new Error(result.error||"SERVER_ERROR");mode="login";render(t.passwordChanged);
    }catch(error){
      const messages={INVALID_EMAIL:t.invalidEmail,INVALID_PASSWORD:t.weakPassword,INVALID_CREDENTIALS:t.invalidCredentials,EMAIL_EXISTS:t.emailExists,EMAIL_NOT_CONFIGURED:t.emailConfig,EMAIL_DELIVERY_FAILED:t.serverError,CODE_EXPIRED:t.codeExpired,INVALID_CODE:t.invalidCode,INVALID_RESET_TOKEN:t.codeExpired,RESET_EXPIRED:t.codeExpired,TRY_LATER:t.tryLater,TOO_MANY_ATTEMPTS:t.tryLater,PASSWORD_MISMATCH:t.passwordMismatch,SERVER_ERROR:t.serverError};render(messages[error.message]||t.serverError);
    }
  });
}

function initializeProfilePage() {
  const root = document.querySelector("[data-profile-page]");
  if (!root) return;
  if (!user?.email) {
    location.replace("index.html");
    return;
  }
  root.hidden = false;

  const refreshSummary = () => {
    const name = user.name && user.name !== user.email ? user.name : profileNameFromEmail(user.email);
    root.querySelector("[data-profile-name]").textContent = name;
    root.querySelector("[data-profile-email]").textContent = user.email;
    root.querySelector("[data-profile-avatar]").textContent = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toLocaleUpperCase()).join("") || "A";
    const details = root.querySelector("[data-profile-details-form]");
    details.elements.name.value = user.name && user.name !== user.email ? user.name : profileNameFromEmail(user.email);
    details.elements.phone.value = user.phone || "";
  };
  const feedback = (section, message, isError = false) => {
    const element = root.querySelector(`[data-profile-feedback="${section}"]`);
    if (!element) return;
    element.classList.toggle("error", isError);
    element.textContent = translateText(message);
  };
  const request = async (path, payload) => {
    const response = await fetch(apiUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) throw new Error(result.error || "SERVER_ERROR");
    return result;
  };
  const showError = (section, error) => {
    const messages = {
      INVALID_CREDENTIALS: "Неверный текущий пароль.",
      INVALID_NAME: "Введите имя длиной не более 80 символов.",
      INVALID_PHONE: "Введите корректный номер телефона.",
      INVALID_EMAIL: "Введите корректный email.",
      EMAIL_EXISTS: "Этот email уже используется.",
      EMAIL_UNCHANGED: "Email не изменился.",
      INVALID_PASSWORD: "Пароль должен содержать от 8 до 128 символов.",
      PASSWORD_MISMATCH: "Новые пароли не совпадают.",
      SERVER_ERROR: "Не удалось сохранить данные. Попробуйте ещё раз.",
    };
    feedback(section, messages[error.message] || "Не удалось сохранить данные. Попробуйте ещё раз.", true);
  };
  const submitWithState = async (form, section, action) => {
    const button = form.querySelector("button[type='submit']");
    button.disabled = true;
    feedback(section, "");
    try { await action(); }
    catch (error) { showError(section, error); }
    finally { button.disabled = false; }
  };

  refreshSummary();
  root.querySelector("[data-profile-details-form]").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    submitWithState(form, "details", async () => {
      const result = await request("/api/auth/profile/details", {
        email: user.email,
        password: data.password,
        name: data.name,
        phone: data.phone,
      });
      user = { ...user, name: result.user.name, phone: result.user.phone };
      put("user", user);
      refreshSummary();
      form.elements.password.value = "";
      feedback("details", "Данные профиля сохранены.");
    });
  });

  root.querySelector("[data-profile-email-form]").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    submitWithState(form, "email", async () => {
      const result = await request("/api/auth/profile/email", {
        currentEmail: user.email,
        newEmail: data.newEmail,
        password: data.password,
      });
      user = { ...user, email: result.user.email };
      put("user", user);
      refreshSummary();
      form.reset();
      feedback("email", "Email успешно изменен. Для входа используйте новый адрес.");
    });
  });

  root.querySelector("[data-profile-password-form]").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    submitWithState(form, "password", async () => {
      if (data.newPassword !== data.confirmPassword) throw new Error("PASSWORD_MISMATCH");
      await request("/api/auth/profile/password", {
        email: user.email,
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      form.reset();
      feedback("password", "Пароль успешно изменен.");
    });
  });

  root.querySelector("[data-profile-logout]").addEventListener("click", () => {
    user = null;
    put("user", null);
    location.href = "index.html";
  });
}

function openAuth() {
  const panel = openOverlay(`<div class="panel-heading"><div><small>AUTO NEED</small><h2>Добро пожаловать</h2></div><button class="close-button" data-close>×</button></div><form class="form-stack" data-auth-form><label>Номер телефона<input name="phone" type="tel" required></label><label>Пароль<input name="password" type="password" required></label><button class="gold-button">Войти</button></form>`);
  panel.querySelector("[data-auth-form]").addEventListener("submit", (event) => { event.preventDefault(); user = {phone: new FormData(event.currentTarget).get("phone")}; put("user", user); panel.closest(".overlay").remove(); toast(translateText("Вы вошли в аккаунт")); });
}
document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addCart(button.dataset.add)));
document.querySelectorAll("[data-cart]").forEach((button) => button.addEventListener("click", openCart));
document.querySelectorAll("[data-wishlist]").forEach((button) => button.addEventListener("click", openWishlist));
document.querySelectorAll("[data-auth]").forEach((button) => button.addEventListener("click", () => {
  if (user?.email) {
    if (page !== "profile") location.href = "profile.html";
    return;
  }
  openAuthV2();
}));
// Admin panel is accessible only via /admin URL — no buttons in header or footer.
function closeLanguageMenu() {
  document.querySelectorAll(".language-menu").forEach((menu) => menu.remove());
  document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-expanded", "false"));
}
document.querySelectorAll("[data-language]").forEach((button) => {
  const control = document.createElement("span");
  control.className = "language-control";
  button.before(control);
  control.append(button);
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    closeLanguageMenu();
    const menu = document.createElement("div");
    menu.className = "language-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML = `<button type="button" role="menuitem" data-lang="ru" class="${currentLanguage === "ru" ? "active" : ""}">RU — Русский</button><button type="button" role="menuitem" data-lang="ky" class="${currentLanguage === "ky" ? "active" : ""}">KY — Кыргызча</button><button type="button" role="menuitem" data-lang="en" class="${currentLanguage === "en" ? "active" : ""}">EN — English</button>`;
    button.parentElement.append(menu);
    button.setAttribute("aria-expanded", "true");
    menu.querySelectorAll("[data-lang]").forEach((option) => option.addEventListener("click", (optionEvent) => {
      optionEvent.stopPropagation();
      applyLanguage(option.dataset.lang);
      closeLanguageMenu();
    }));
  });
});
document.addEventListener("click", closeLanguageMenu);
const themeHeaderTools = document.querySelector(".header-tools");
if (themeHeaderTools && !themeHeaderTools.querySelector("[data-theme]")) {
  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-button";
  themeButton.dataset.theme = "";
  themeHeaderTools.insertBefore(themeButton, themeHeaderTools.firstElementChild);
}
const updateThemeButtons = () => {
  const dark = document.body.classList.contains("dark");
  const labels = {
    ru: dark ? "Переключить на светлую тему" : "Переключить на тёмную тему",
    ky: dark ? "Жарык темага өткөрүү" : "Караңгы темага өткөрүү",
    en: dark ? "Switch to light theme" : "Switch to dark theme",
  };
  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
    button.setAttribute("aria-label", labels[currentLanguage] || labels.ru);
    button.setAttribute("aria-pressed", String(dark));
    button.title = labels[currentLanguage] || labels.ru;
  });
};
document.querySelectorAll("[data-theme]").forEach((button) => button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  document.documentElement.classList.toggle("dark-preload", dark);
  localStorage.setItem("autoneed-theme", dark ? "dark" : "light");
  updateThemeButtons();
}));
document.querySelectorAll(".menu-toggle").forEach((button) => button.addEventListener("click", () => document.querySelector(".main-nav").classList.toggle("open")));
// Warm same-site pages before navigation so the next screen can use the browser cache.
const prefetchedPages = new Set();
function prefetchPageFromLink(target) {
  const link = target instanceof Element ? target.closest("a[href]") : null;
  if (!link || !link.href || prefetchedPages.has(link.href)) return;
  const connection = navigator.connection;
  if (connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType)) return;
  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin || destination.pathname === location.pathname || !/\.(html)?$/i.test(destination.pathname)) return;
  const hint = document.createElement("link");
  hint.rel = "prefetch";
  hint.href = destination.href;
  hint.as = "document";
  document.head.append(hint);
  prefetchedPages.add(link.href);
}
document.addEventListener("pointerover", (event) => prefetchPageFromLink(event.target), {passive:true});
document.addEventListener("focusin", (event) => prefetchPageFromLink(event.target));
document.addEventListener("touchstart", (event) => prefetchPageFromLink(event.target), {passive:true});
let searchDebounceTimer;
document.querySelector("[data-search]")?.addEventListener("input", () => {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(filterProducts, 120);
});
document.querySelector("[data-sort]")?.addEventListener("change", filterProducts);
document.querySelector("[data-contact-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const text = `Здравствуйте! Сообщение с сайта Auto Need.\nИмя: ${name}\nТелефон: ${phone}\nСообщение: ${message}`;
  const whatsappUrl = `https://wa.me/996501306654?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

const AI_CHAT_LIMIT = 50;
const AI_CHAT_USAGE_KEY = "autoneed-ai-chat-usage";
const aiChatHistory = [];
let aiChatPanel = null;
let aiChatToggle = null;
let aiChatSending = false;

const aiChatCopy = {
  ru: {
    usage: (count) => `Сегодня: ${count}/${AI_CHAT_LIMIT} вопросов`,
    limit: "Дневной лимит вопросов исчерпан. Возвращайтесь завтра.",
    loading: "Готовлю короткий ответ...",
    unavailable: "Не удалось получить ответ. Попробуйте ещё раз позже.",
    notConfigured: "ИИ-помощник не настроен: администратору нужно добавить Gemini API key на сервере.",
    invalidKey: "Ключ Gemini API неверный или не имеет доступа. Администратору нужно проверить настройки сервера.",
    rateLimited: "Достигнут лимит запросов AI. Попробуйте немного позже.",
    modelUnavailable: "Модель AI недоступна. Администратору нужно проверить настройки Gemini.",
    timeout: "AI не успел ответить. Попробуйте ещё раз."
  },
  ky: {
    usage: (count) => `Бүгүн: ${count}/${AI_CHAT_LIMIT} суроо`,
    limit: "Күнүмдүк суроо лимитиңиз түгөндү, эртең кайра келиңиз.",
    loading: "Жообуңуз даярдалып жатат...",
    unavailable: "Жооп алуу мүмкүн болгон жок. Кийинчерээк кайра аракет кылыңыз.",
    notConfigured: "AI жардамчы иштеши үчүн администратор Gemini API ачкычын серверге кошушу керек.",
    invalidKey: "Gemini API ачкычы туура эмес же уруксат берилген эмес. Администратор сервердеги ачкычты текшериши керек.",
    rateLimited: "AI суроо лимитине жетти. Бир аздан кийин кайра аракет кылыңыз.",
    modelUnavailable: "AI модели жеткиликсиз. Администратор Gemini моделинин жөндөөлөрүн текшериши керек.",
    timeout: "AI жооп берүүгө көп убакыт кетирди. Кайра аракет кылыңыз."
  },
  en: {
    usage: (count) => `Today: ${count}/${AI_CHAT_LIMIT} questions`,
    limit: "Your daily question limit is used up. Please come back tomorrow.",
    loading: "Preparing a short answer...",
    unavailable: "Could not get a reply. Please try again later.",
    notConfigured: "The AI assistant is not configured. An administrator must add the Gemini API key to the server.",
    invalidKey: "The Gemini API key is invalid or unauthorized. An administrator must check the server configuration.",
    rateLimited: "The AI request limit has been reached. Please try again shortly.",
    modelUnavailable: "The AI model is unavailable. An administrator must check the Gemini model settings.",
    timeout: "The AI response took too long. Please try again."
  }
};

function getAiChatCopy() {
  return aiChatCopy[currentLanguage] || aiChatCopy.ru;
}

function getAiChatErrorMessage(code) {
  const copy = getAiChatCopy();
  const messages = {
    AI_NOT_CONFIGURED: copy.notConfigured,
    AI_INVALID_API_KEY: copy.invalidKey,
    AI_RATE_LIMITED: copy.rateLimited,
    AI_MODEL_UNAVAILABLE: copy.modelUnavailable,
    AI_TIMEOUT: copy.timeout
  };
  return messages[code] || copy.unavailable;
}

function localDateKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function readAiChatUsage() {
  const today = localDateKey();
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(AI_CHAT_USAGE_KEY) || "null");
  } catch {
    saved = null;
  }
  if (!saved || saved.date !== today || !Number.isInteger(saved.count) || saved.count < 0) {
    saved = { date: today, count: 0 };
    localStorage.setItem(AI_CHAT_USAGE_KEY, JSON.stringify(saved));
  }
  return saved;
}

function updateAiChatQuota() {
  if (!aiChatPanel) return;
  const usage = readAiChatUsage();
  const full = usage.count >= AI_CHAT_LIMIT;
  const copy = getAiChatCopy();
  const usageLabel = aiChatPanel.querySelector("[data-ai-chat-usage]");
  const limitLabel = aiChatPanel.querySelector("[data-ai-chat-limit]");
  const input = aiChatPanel.querySelector("[data-ai-chat-input]");
  const sendButton = aiChatPanel.querySelector("[data-ai-chat-send]");
  if (usageLabel) usageLabel.textContent = copy.usage(Math.min(usage.count, AI_CHAT_LIMIT));
  if (limitLabel) {
    limitLabel.textContent = copy.limit;
    limitLabel.hidden = !full;
  }
  if (input) input.disabled = full || aiChatSending;
  if (sendButton) sendButton.disabled = full || aiChatSending;
  if (aiChatToggle) {
    const isOpen = !aiChatPanel.hidden;
    const labels = {
      ru: isOpen ? "Закрыть чат" : "Открыть чат с AI",
      ky: isOpen ? "Чатты жабуу" : "AI жардамчыны ачуу",
      en: isOpen ? "Close chat" : "Open AI chat"
    };
    aiChatToggle.setAttribute("aria-label", labels[currentLanguage] || labels.ru);
    aiChatToggle.setAttribute("aria-expanded", String(isOpen));
  }
}

function initializeAiChat() {
  const widget = document.createElement("div");
  widget.className = "ai-chat-widget";
  widget.innerHTML = `
    <button class="ai-chat-toggle" type="button" aria-label="Открыть чат с AI" aria-expanded="false">
      <span class="ai-chat-toggle-mark" aria-hidden="true">✦</span>
      <span class="ai-chat-toggle-label">AI</span>
    </button>
    <section class="ai-chat-panel" data-ai-chat-panel hidden role="dialog" aria-modal="false" aria-labelledby="ai-chat-title">
      <header class="ai-chat-header">
        <div>
          <span class="ai-chat-eyebrow">Auto Need</span>
          <h2 id="ai-chat-title">ИИ-помощник Auto Need</h2>
          <p>Отвечаю только на кыргызском</p>
        </div>
        <button class="ai-chat-close" type="button" aria-label="Закрыть чат">×</button>
      </header>
      <div class="ai-chat-messages" data-ai-chat-messages role="log" aria-live="polite" aria-relevant="additions"></div>
      <div class="ai-chat-quota">
        <span data-ai-chat-usage></span>
        <span data-ai-chat-limit hidden></span>
      </div>
      <form class="ai-chat-form" data-ai-chat-form>
        <input data-ai-chat-input name="message" type="text" maxlength="1000" autocomplete="off" placeholder="Напишите ваш вопрос..." aria-label="Ваш вопрос" required>
        <button data-ai-chat-send type="submit">Отправить</button>
      </form>
    </section>
  `;
  document.body.append(widget);

  aiChatPanel = widget.querySelector("[data-ai-chat-panel]");
  aiChatToggle = widget.querySelector(".ai-chat-toggle");
  const closeButton = widget.querySelector(".ai-chat-close");
  const form = widget.querySelector("[data-ai-chat-form]");
  const input = widget.querySelector("[data-ai-chat-input]");
  const messages = widget.querySelector("[data-ai-chat-messages]");

  const addMessage = (role, text) => {
    const message = document.createElement("div");
    message.className = `ai-chat-message ${role}`;
    message.textContent = text;
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  };

  addMessage("assistant", "Саламатсызбы! Auto Need боюнча кандай сурооңуз бар?");
  aiChatToggle.addEventListener("click", () => {
    aiChatPanel.hidden = !aiChatPanel.hidden;
    updateAiChatQuota();
    if (!aiChatPanel.hidden) input.focus();
  });
  closeButton.addEventListener("click", () => {
    aiChatPanel.hidden = true;
    updateAiChatQuota();
    aiChatToggle.focus();
  });
  aiChatPanel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      aiChatPanel.hidden = true;
      updateAiChatQuota();
      aiChatToggle.focus();
    }
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = String(new FormData(form).get("message") || "").trim();
    if (!question || aiChatSending) return;
    const usage = readAiChatUsage();
    if (usage.count >= AI_CHAT_LIMIT) {
      updateAiChatQuota();
      return;
    }

    usage.count += 1;
    localStorage.setItem(AI_CHAT_USAGE_KEY, JSON.stringify(usage));
    addMessage("user", question);
    form.reset();
    aiChatSending = true;
    updateAiChatQuota();
    const pending = addMessage("assistant", getAiChatCopy().loading);

    try {
      const response = await fetch(apiUrl("/api/ai/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: aiChatHistory.slice(-10) })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "AI_SERVICE_UNAVAILABLE");
      const reply = String(result.reply || "").trim();
      if (!reply) throw new Error("AI_SERVICE_UNAVAILABLE");
      pending.remove();
      addMessage("assistant", reply);
      aiChatHistory.push({ role: "user", content: question }, { role: "assistant", content: reply });
      if (aiChatHistory.length > 10) aiChatHistory.splice(0, aiChatHistory.length - 10);
    } catch (error) {
      pending.remove();
      console.error("[AI chat] Request failed:", error.message);
      addMessage("assistant", getAiChatErrorMessage(error.message));
    } finally {
      aiChatSending = false;
      updateAiChatQuota();
      if (usage.count < AI_CHAT_LIMIT) input.focus();
    }
  });

  updateAiChatQuota();
  window.addEventListener("storage", (event) => {
    if (event.key === AI_CHAT_USAGE_KEY) updateAiChatQuota();
  });
  document.addEventListener("visibilitychange", updateAiChatQuota);
  window.setInterval(updateAiChatQuota, 60000);
}

if (localStorage.getItem("autoneed-theme") === "dark") {
  document.body.classList.add("dark");
  document.documentElement.classList.add("dark-preload");
} else {
  document.documentElement.classList.remove("dark-preload");
}
updateThemeButtons();
renderCategories(); filterProducts(); updateCounters();
initializeAiChat();
if (currentLanguage !== "ru") applyLanguage(currentLanguage);
initializeProfilePage();
