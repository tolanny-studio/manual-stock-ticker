// Defines the structure of a company object.
// Every Company must have these four properties and their respective types.
interface Company {
  name: string;
  symbol: string;
  price: number;
  date: string;
}

// Stores the previous stock price so we can compare it
// with the newly generated price.
// null means we haven't stored a previous price yet.
let previousPrice: number | null = null;

// Creates our company object with its initial information.
const company: Company = {
  name: "QtechAI",
  symbol: "QTA",
  price: Math.random() * 3, // Generates a random price between 0 and 3.
  date: new Date().toLocaleTimeString("en-GB"),
};

// Get HTML elements from the DOM.
// The type assertions tell TypeScript what kind of elements we expect.
// | null accounts for the possibility that an element doesn't exist.

const companyName = document.getElementById(
  "company_name_el",
) as HTMLHeadingElement | null;

const companySymbol = document.getElementById(
  "symbol_el",
) as HTMLParagraphElement | null;

const companyPrice = document.getElementById(
  "price_el",
) as HTMLParagraphElement | null;

const priceTime = document.getElementById(
  "date_el",
) as HTMLParagraphElement | null;

// Display initial company information.
// We check that each element exists before updating its content.

if (companyName) companyName.textContent = company.name;
if (companySymbol) companySymbol.textContent = company.symbol;

// Save the initial price as our first previous price.
// toFixed(2) limits the price to two decimal places.
// Number() converts the resulting string back into a number.
previousPrice = Number(company.price.toFixed(2));

// Display the initial stock price with a blue ball.
// The blue ball represents the starting price before comparison.
if (companyPrice) {
  companyPrice.textContent = `$${previousPrice.toFixed(2)} 🔵`;
}

// UPDATE TIME

// Gets the current time and updates the HTML element.
// This function will run every second.
const updateTime = () => {
  const currentTime = new Date().toLocaleTimeString("en-GB");

  if (priceTime) {
    priceTime.textContent = currentTime;
  }
};

// Executes updateTime every 1,000 milliseconds (1 second).
setInterval(updateTime, 1000);

// UPDATE STOCK PRICE

// Generates a new random stock price and compares it
// with the previously stored price.

const updatePrice = () => {
  // Generate a new random price and round it to two decimal places.
  const currentPrice = Number((Math.random() * 3).toFixed(2));

  // This variable will hold the appropriate indicator
  // depending on whether the stock price increased, decreased, or stayed the same.
  let priceStatus: string;

  // Compare the new price with the previous price.
  if (currentPrice === previousPrice) {
    priceStatus = "🟡"; // Price remains unchanged.
  } else if (currentPrice > previousPrice!) {
    priceStatus = "🟢"; // Price has increased.
  } else {
    priceStatus = "🔴"; // Price has decreased.
  }

  // Display the new price alongside its corresponding indicator.
  if (companyPrice) {
    companyPrice.textContent = `$${currentPrice.toFixed(2)}`;

    companyPrice.classList.remove("price-up", "price-down", "price-same");

    if (currentPrice > previousPrice!) {
      companyPrice.classList.add("price-up");
    } else if (currentPrice < previousPrice!) {
      companyPrice.classList.add("price-down");
    } else {
      companyPrice.classList.add("price-same");
    }
  }

  // IMPORTANT:
  // Store the current price as the previous price.
  // This allows the next update to compare against the latest price,
  // rather than always comparing against the initial price.
  previousPrice = currentPrice;
};

// Executes updatePrice every 5,000 milliseconds (5 seconds).
setInterval(updatePrice, 5000);
