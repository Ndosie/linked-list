# Linked List (JavaScript)

A small educational implementation of a singly linked list in JavaScript.

Files
- `linked_list.js` — contains `Node` and `LinkedList` classes and exports `LinkedList`.
- `main.js` — example usage / runner (open in your editor).

Quick description
This project implements a simple singly linked list with methods to append, prepend, insert and remove nodes, and utility helpers like `size()`, `at(index)`, `contains(value)`, `find(value)`, and `toString()`.

Usage

This project uses plain JavaScript modules (ESM). To run examples from `main.js` with Node.js, you need to run the file directly with the node command `node main.js`

Example (Node + ESM):

```javascript
import { LinkedList } from './linked_list.js'

const list = new LinkedList()
list.append(1)
list.append(2)
list.append(3)
console.log(list.toString()) // ( 1 ) -> ( 2 ) -> ( 3 ) -> null
console.log('size:', list.size())

list.prepend(0)
console.log(list.toString()) // ( 0 ) -> ( 1 ) -> ( 2 ) -> ( 3 ) -> null

console.log('contains 2?', list.contains(2))
console.log('find 3 at index', list.find(3))

list.insertAt(1.5, 2)
console.log(list.toString())

list.removeAt(2)
console.log(list.toString())

list.pop()
console.log(list.toString())
```

API
- `new LinkedList()` — create an empty list
- `append(value)` — add `value` to the tail
- `prepend(value)` — add `value` to the head
- `size()` — returns number of nodes
- `at(index)` — returns node at zero-based `index`, or `null` if out-of-range
- `pop()` — removes the tail node
- `contains(value)` — returns `true` if a node with value exists
- `find(value)` — returns index of first node with `value`, or `-1`
- `toString()` — returns a string representation of the list
- `insertAt(value, index)` — inserts `value` before `index`
- `removeAt(index)` — removes node at `index`

Contributing
- This repository is for practice. Feel free to open issues or submit improvements: better error handling, unit tests, or type annotations (TypeScript).

License
- Public domain / MIT-style for educational use.
