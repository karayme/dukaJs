import { add, subtract}from "./modules.js";
console.log(add(20, 30));
console.log(subtract(40, 31))

console.log('1, start');
setTimeout(() => console.log('3, done working'), 1000);
console.log('2 still working')