import { add, subtract}from "./math.js"; //name import 
import { multiply as times } from "./math.js"; //impoting and renaming a function
import * as math from "./math.js" //impoting everything and renaming a function 
import greetings from "./greetings .js"; //importing a default function  

console.log(greetings("Brian"));
console.log(math.devide(8,2)) //calling a funtion from all
console.log(add(20, 30));
console.log(subtract(40, 31))
console.log (times(2, 3))
console.log('1, start');
setTimeout(() => console.log('3, done working'), 1000);
console.log('2 still working')