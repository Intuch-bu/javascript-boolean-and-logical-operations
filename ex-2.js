// Exercise #2: Promotion Conditions

// Start coding here
let lastMonthPaidMoreThan4000;
let isWeekday;
let hasBoughtProductFromITCategory;
let hasAttendedDiscountEvent;
let isPlatinum;

let hasPromotion;

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
let lastMonthPaid = 4001;
let paidDay = "Friday"
let memberType = "Gold"


lastMonthPaidMoreThan4000 = (lastMonthPaid > 4000);
isWeekday = weekdays.includes(paidDay);
hasBoughtProductFromITCategory = false;
hasAttendedDiscountEvent = true;
isPlatinum = (memberType == "Platinum");

hasPromotion = ( (lastMonthPaidMoreThan4000 && isWeekday && !hasBoughtProductFromITCategory && !hasAttendedDiscountEvent) || isPlatinum);



console.log(hasPromotion);
