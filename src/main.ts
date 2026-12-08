interface Company {
  name: string;
  symbol: string;
  price: number;
  date: string;
}

let previousPrice: number | null = null;

const company: Company = {
  name: "QtechAI",
  symbol: "QTA",
  price: Math.random() * 3,
  date: new Date().toLocaleTimeString("en-GB"),
};

const { name, symbol, price, date } = company;
previousPrice = Number(price.toFixed(2));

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
if (companyPrice)
  companyPrice.textContent = `$${price.toFixed(2).toString()} 🔵`;
if (priceTime) priceTime.textContent = date;

const updateTime = () => {
  const currentTime = new Date().toLocaleTimeString("en-GB");
  if (priceTime) priceTime.textContent = currentTime;
};
setInterval(updateTime, 1000);

const updatePrice = () => {
  let priceStatus: string = "";
  const currentPrice = Number((Math.random() * 3).toFixed(2));
  // console.log(typeof currentPrice);

  if (currentPrice === previousPrice) {
    priceStatus = "🟡";
  } else if (currentPrice > previousPrice) {
    priceStatus = "🟢";
  } else {
    priceStatus = "🔴";
  }

  if (currentPrice && priceStatus)
    companyPrice.textContent = `$${currentPrice} ${priceStatus}`;
};
setInterval(updatePrice, 5000);
