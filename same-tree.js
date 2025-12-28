/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */

function TreeNode(val, left, right) {
    this.val = (val===undefined ? 0 : val)
    this.left = (left===undefined ? null : left)
    this.right = (right===undefined ? null : right)
}

var isSameTree = function(p, q) {
    
    if(p==null && q==null){
        return true
    }

    if(p==null || q==null){
        return false
    }

    if(p.val!=q.val){
        return false
    }

    return p.val==q.val && isSameTree(p.left,q.left) && isSameTree(p.right,q.right)
};



const node1= new TreeNode(1);


const node2= new TreeNode(2);
const node3= new TreeNode(3);

const node4= new TreeNode(1);
const node5= new TreeNode(2);
const node6= new TreeNode(3);

// const node6= new TreeNode(6);
// const node7= new TreeNode(9);

node1.left = node2;
node1.right = node3;



node4.left = node5;
node4.right = node6;
// node2.left = node4;
// node2.right = node5;

// node3.left=node4;
// node3.right=node5;


console.log(isSameTree(node1,node4))