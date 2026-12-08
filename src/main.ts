const company = {
  name: "QtechAI",
  symbol: "QTA",
  price: Math.random() * 3,
  date: new Date().toTimeString().slice(0, 8).replaceAll(":", "/"),
};

const { name, symbol, price, date } = company;


const companyName =
  (document.getElementById("company_name_el") as HTMLHeadingElement) || null;
const companySymbol =
  (document.getElementById("symbol_el") as HTMLParagraphElement) || null;
const companyPrice =
  (document.getElementById("price_el") as HTMLParagraphElement) || null;
const priceDate =
  (document.getElementById("date_el") as HTMLParagraphElement) || null;

if (companyName) companyName.textContent = name;
if(companySymbol) companySymbol.textContent = symbol
if(companyPrice) companyPrice.textContent = price.toFixed(2).toString()
if(priceDate) priceDate.textContent = date
