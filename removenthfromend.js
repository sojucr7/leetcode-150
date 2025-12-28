
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */


function ListNode(val, next) {
      this.val = (val===undefined ? 0 : val)
      this.next = (next===undefined ? null : next)
}
  
var removeNthFromEnd = function(head, n) {

   // dummy works even if ListNode constructor isn't available
  const dummy = { val: 0, next: head };
  let fast = dummy;
  let slow = dummy;

  // Move `fast` n steps ahead
  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  // Move both until fast is at the last node
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }
  // slow.next is the node to remove
  slow.next = slow.next.next;
  
  return dummy.next;
};

const node1=new ListNode(1)
const node2=new ListNode(2)
const node3=new ListNode(3)
const node4=new ListNode(4)
const node5=new ListNode(5)
const node6=new ListNode(6)

node1.next=node2
node2.next=node3
node3.next=node4
node4.next=node5
node5.next=node6

let a=removeNthFromEnd(node1,1)

