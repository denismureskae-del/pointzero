export const siteUrl = "https://pointnow.ru";
export const serviceDescription = "Индивидуальный разговор 60–90 минут для тех, чьи прежние стратегии перестали работать. Вместе выявляем, что мешает принимать решения, и находим следующий осознанный шаг";

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const legal = path === "/legal";
  const found = path === "/" || legal;
  return {
    title: legal ? "Политика конфиденциальности — Точка Ноль | Denis Mureskae" : found ? "Точка Ноль — Сдвиг формы личности | Denis Mureskae" : "Страница не найдена — Точка Ноль",
    description: legal ? "Правовые документы сайта Точка Ноль: сведения о конфиденциальности, отсутствии форм регистрации и контактах через WhatsApp и Telegram." : found ? serviceDescription + ". Denis Mureskae — автор метода Точка Ноль. Бесплатное знакомство 15–20 минут, без обязательств." : "Страница не найдена. Вернитесь на главную сайта Точка Ноль.",
    canonical: `${siteUrl}${legal ? "/legal" : "/"}`,
    robots: found ? "index, follow" : "noindex, follow",
  };
}

export function structuredData(pathname: string) {
  const person = {
    "@type": "Person", "@id": `${siteUrl}/#denis`, name: "Denis Mureskae",
    url: `${siteUrl}/#about`, jobTitle: "Инженер формы личности",
    sameAs: ["https://t.me/mureskae"],
  };
  return {
    "@context": "https://schema.org",
    "@graph": pathname.replace(/\/$/, "") === "/legal" ? [person] : [person, {
      "@type": "Service", "@id": `${siteUrl}/#service`,
      name: "Точка Ноль — инженер формы личности", description: serviceDescription,
      url: `${siteUrl}/`, serviceType: "Индивидуальный разговор", provider: { "@id": `${siteUrl}/#denis` },
    }],
  };
}