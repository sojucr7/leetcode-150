/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
     
    let slow = head;
    let fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    let prev=null
    let current=slow

    while(current){ 

        let next=current.next
        current.next=prev
        prev=current
        current=next
    }
    

    let dummyNode=new ListNode()

    let merged=dummyNode

    let list1=head

    let list2=prev

    let counter=0

    while(list1 && list2){

        if(counter%2==0){
            dummyNode.next=list1
            list1=list1.next   
        }else{
            dummyNode.next=list2
            list2=list2.next
        }
        counter++
        dummyNode=dummyNode.next
    }
    return merged.next
};