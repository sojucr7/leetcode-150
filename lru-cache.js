/**
 * @param {number} capacity
 */
function Node(key,val, next,prev) {
    this.key=key
    this.val = (val===undefined ? 0 : val)
    this.next = (next===undefined ? null : next)
    this.prev = (prev===undefined ? null : prev)
}

var LRUCache = function(capacity) {
    this.capacity=capacity
    this.head=new Node(0,null,null)
    this.tail=new Node(0,null,null)
    this.head.next=this.tail
    this.tail.prev=this.head
    this.cache=new Map()
};

LRUCache.prototype._removeNode = function(node) {
    node.prev.next=node.next
    node.next.prev=node.prev
}

LRUCache.prototype._addToHead = function(node) {
    const next=this.head.next
    this.head.next=node
    node.prev=this.head
    node.next=next
    next.prev=node
}

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if(!this.cache.get(key)){
        return -1
    }
    const node=this.cache.get(key)
    this._removeNode(node)
    this._addToHead(node)
    return node.val
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    if(!this.cache.get(key)){
      const node=new Node(key,value)
      this._addToHead(node)
      this.cache.set(key,node)
      if(this.cache.size>this.capacity){
        const leastUsed=this.tail.prev
        this.cache.delete(leastUsed.key)
        this._removeNode(this.tail.prev)
      } 
    }else{
      const node=this.cache.get(key)
      node.val=value
      this.cache.set(key,node)
      this._removeNode(node)
      this._addToHead(node)
    }

};

/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */

var obj = new LRUCache(2)
obj.put(2,1)
obj.put(1,1)
obj.put(2,3)
obj.put(4,1)
console.log(obj.get(1))
console.log(obj.get(2))