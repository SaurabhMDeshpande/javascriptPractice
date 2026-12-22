//A Map stores key–value pairs like an object, but keys can be any type (even null, objects or
//functions), it keeps insertion order and has a size property.

const myMap = new Map();
myMap.set("key1", "value1");
myMap.set("key2", "value2");
myMap.set("key4", "value22");
myMap.set("key4", "value222"); // same key -> value overwritten
myMap.set(null, "naveen"); // null is a valid key

console.log(myMap.get("key1")); // value1
console.log(myMap.get("key2")); // value2
console.log(myMap.get("key4")); // value222
console.log(myMap.get(null)); // naveen