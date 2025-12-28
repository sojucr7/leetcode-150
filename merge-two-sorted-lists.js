/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */


function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}

var mergeTwoLists = function (list1, list2) {

    let dummy = new ListNode(undefined)


    let merged = dummy

    while (list1 != null && list2 != null) {

        if (list1.val < list2.val) {
            merged.next = list1
            list1 = list1.next

        } else {
            merged.next = list2
            list2 = list2.next
        }
        merged = merged.next

    }

    if (list1 != null) {
        merged.next = list1
    }

    if (list2 != null) {
        merged.next = list2
    }


    return dummy.next
};


const node1 = new ListNode(1)
const node2 = new ListNode(2)
const node3 = new ListNode(4)

node1.next = node2
node2.next = node3

const node4 = new ListNode(1)
const node5 = new ListNode(3)
const node6 = new ListNode(4)

node4.next = node5
node5.next = node6

let op=mergeTwoLists(node1, node4)

while(op!=null){
    console.log(op.val)
    op=op.next
}