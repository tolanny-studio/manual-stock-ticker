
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

// Get HTML elements
const companyName = document.getElementById(
  "company_name_el"
) as HTMLHeadingElement | null;

const companySymbol = document.getElementById(
  "symbol_el"
) as HTMLParagraphElement | null;

const companyPrice = document.getElementById(
  "price_el"
) as HTMLParagraphElement | null;

const priceTime = document.getElementById(
  "date_el"
) as HTMLParagraphElement | null;

// Display initial company information
if (companyName) companyName.textContent = company.name;
if (companySymbol) companySymbol.textContent = company.symbol;

previousPrice = Number(company.price.toFixed(2));

if (companyPrice) {
  companyPrice.textContent = `$${previousPrice.toFixed(2)} 🔵`;
}

// Update time
const updateTime = () => {
  const currentTime = new Date().toLocaleTimeString("en-GB");

  if (priceTime) {
    priceTime.textContent = currentTime;
  }
};

setInterval(updateTime, 1000);

// Update price
const updatePrice = () => {
  const currentPrice = Number((Math.random() * 3).toFixed(2));

  let priceStatus: string;

  if (currentPrice === previousPrice) {
    priceStatus = "🟡";
  } else if (currentPrice > previousPrice!) {
    priceStatus = "🟢";
  } else {
    priceStatus = "🔴";
  }

  if (companyPrice) {
    companyPrice.textContent = `$${currentPrice.toFixed(2)} ${priceStatus}`;
  }

  // Save current price for the next comparison
  previousPrice = currentPrice;
};

setInterval(updatePrice, 5000);
