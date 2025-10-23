import { LinkedList } from "./linked_list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
console.log(list.toString());
list.prepend('hen')
console.log(list.toString());
console.log(list.size());
console.log(list.head)
console.log(list.tail)
console.log(list.at(5))
console.log(list.contains('snake'))
console.log(list.contains('lion'))
console.log(list.find('snake'))
console.log(list.find('lion'))
list.pop()
console.log(list.toString());
list.insertAt('Zebra', 0)
console.log(list.toString());
list.insertAt('pig', 6)
console.log(list.toString());
list.insertAt('Deer', 3)
console.log(list.toString());
list.removeAt(0)
console.log(list.toString());
list.removeAt(2)
console.log(list.toString());
list.removeAt(6)
console.log(list.toString());
console.log(list.length)