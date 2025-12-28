
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */


function ListNode(val, next) {
      this.val = (val===undefined ? 0 : val)
      this.next = (next===undefined ? null : next)
}
  
var addTwoNumbers = function(l1, l2) {

  const dummyNode=new ListNode(0)
  let carry=0
  let ans=dummyNode
  while(l1!=null || l2!=null || carry !=0){
    const x=l1? l1.val:0
    const y=l2?l2.val:0
    const sum=x+y+carry
    carry=Math.floor(sum/10)
    ans.next=new ListNode(Math.floor(sum%10))
    ans=ans.next
    l1=l1?l1.next:null
    l2=l2?l2.next:null
  }
  return dummyNode.next    
};

const node1=new ListNode(2)
const node2=new ListNode(4)
const node3=new ListNode(3)


const node4=new ListNode(5)
const node5=new ListNode(6)
const node6=new ListNode(4)

node1.next=node2
node2.next=node3


node4.next=node5
node5.next=node6

let head=addTwoNumbers(node1,node4)

while(head){
  console.log(head.val)
  head=head.next
}