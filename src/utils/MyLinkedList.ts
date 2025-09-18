class Node<T> {
  constructor(public data: T, public next: Node<T> | null = null) {}
}

export class MyLinkedList<T> {
  private head: Node<T> | null = null
  private tail: Node<T> | null = null
  private _size = 0

  get size() { return this._size }

  add(data: T): void {
    const newNode = new Node(data)
    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail!.next = newNode
      this.tail = newNode
    }
    this._size++
  }

  get(index: number): T | null {
    if (index < 0 || index >= this._size) return null
    let cur = this.head!
    for (let i = 0; i < index; i++) {
      cur = cur.next!
    }
    return cur.data
  }

  delete(index: number): void {
    if (index < 0 || index >= this._size || !this.head) return
    
    if (index === 0) {
      this.head = this.head.next
      if (!this.head) this.tail = null
      this._size--
      return
    }
    
    let prev = this.head
    for (let i = 0; i < index - 1; i++) {
      prev = prev.next!
    }
    
    const nodeToDelete = prev.next!
    prev.next = nodeToDelete.next
    if (nodeToDelete === this.tail) this.tail = prev
    this._size--
  }

  toArray(): T[] {
    const arr: T[] = []
    let cur = this.head
    while (cur) {
      arr.push(cur.data)
      cur = cur.next
    }
    return arr
  }
}
