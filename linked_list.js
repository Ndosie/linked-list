class Node {
    constructor(value, nextNode = null) {
        this.value = value
        this.nextNode = nextNode
    }
}


class LinkedList{
    constructor() {
        this.head = null
        this.tail = null
        this.length = 0
    }

    append(value) {
        const node = new Node(value)
        if (!this.head) {
            this.head = node
            this.tail = node
        } else {
            this.tail.nextNode = node
            this.tail = node
        }
        this.length++
    }

    prepend(value) {
        const node = new Node(value)
        if (!this.head) {
            this.head = node
            this.tail = node
        } else {
            node.nextNode = this.head
            this.head = node
        }
        this.length++
    }

    size() {
        return this.length
    }

    at(index) {
        if (index < 0 || index >= this.length) return null

        let i = 0
        let current = this.head
        while (i < index) {
            current = current.nextNode
            i++
        }
        return current
    }

    pop() {
        if (!this.head) return 'There are no items in the list'
        if (this.head === this.tail){
            this.head = this.tail = null
            return
        }
        const prevNode = this.at(this.length - 2)
        prevNode.nextNode = null
        this.length--
    }

    contains(value) {
        let current = this.head
        while (current) {
            if (current.value === value) return true
            current = current.nextNode
        }
        return false
    }

    find(value) {
        let i = 0
        let current = this.head
        while (i < this.length) {
            if (current.value === value) return i
            current = current.nextNode
            i++
        }
        return -1
    }

    toString() {
        let string = ''
        let current = this.head
        while (current) {
            string += `( ${current.value} ) -> `
            current = current.nextNode
        }
        
        return string + 'null'
    }

    insertAt(value, index) {
        if (index < 0 || index >= this.length) return 'Index out of range'

        if (index === 0) {
            this.prepend(value)
            return
        }
        
        const prevNode = this.at(index - 1)
        const node = new Node(value, prevNode.nextNode)
        prevNode.nextNode = node
        this.length++
    }

    removeAt(index) {
        if (index < 0 || index >= this.length) return 'Index out of range'
        
        if (index === 0) {
            this.head = this.head.nextNode
            if (this.length === 1) this.tail = null
            this.length--
            return
        }

        if (index === this.length - 1) {
            this.pop()
            return
        }

        const prevNode = this.at(index - 1)
        const afterNode = this.at(index + 1)
        prevNode.nextNode = afterNode
        this.length--
    }
}

export {LinkedList}