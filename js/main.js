// Date

// Define date
const currentDate = new Date();
console.log(currentDate);

// by milliseconds
const myDate = new Date(1359270000000);
console.log(myDate);

// by day-month-year
const myDate2 = new Date("27 March 2009"); // 3/27/2009 or "3 27 2009"
console.log(myDate2);

// by date params
const myDate3 = new Date(2012, 11, 25, 18, 30, 20, 10); // params: year, month, day, hours, minutes, seconds, milliseconds
console.log(myDate3);
