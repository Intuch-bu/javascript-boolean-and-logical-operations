let isOver18;
let hasCriminalBlacklist;

let age = 18;

let isAllow;

// Start coding here

isOver18 = (age > 18);
hasCriminalBlacklist = false;

isAllow = isOver18 && !hasCriminalBlacklist;

console.log(isAllow);
