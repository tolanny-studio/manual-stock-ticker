const company = {
  name: "QtechAI",
  symbol: "QTA",
  price: Math.random() * 3,
  date: new Date().toLocaleTimeString("en-GB"),
};

const { name, symbol, price, date } = company;

const companyName =
  (document.getElementById("company_name_el") as HTMLHeadingElement) || null;
const companySymbol =
  (document.getElementById("symbol_el") as HTMLParagraphElement) || null;
const companyPrice =
  (document.getElementById("price_el") as HTMLParagraphElement) || null;
const priceTime =
  (document.getElementById("date_el") as HTMLParagraphElement) || null;

if (companyName) companyName.textContent = name;
if (companySymbol) companySymbol.textContent = symbol;
if (companyPrice) companyPrice.textContent = `$${price.toFixed(2).toString()}`;
if (priceTime) priceTime.textContent = date;

const updateTime = () => {
  const currentTime = new Date().toLocaleTimeString("en-GB");
  if (priceTime) priceTime.textContent = currentTime;
};
setInterval(updateTime, 1000);

const updatePrice = () => {
  const currentPrice = Math.random() * 3;
  if (currentPrice)
    companyPrice.textContent = `$${currentPrice.toFixed(2).toString()}`;
};
setInterval(updatePrice,5000)