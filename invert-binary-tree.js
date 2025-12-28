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

var maxDepth = function(root) {
    if(!root){
        return 0
    }
    return 1+Math.max(maxDepth(root.left),maxDepth(root.right))
};



const node1= new TreeNode(3);


const node2= new TreeNode(9);
const node3= new TreeNode(20);

const node4= new TreeNode(15);
const node5= new TreeNode(7);


// const node6= new TreeNode(6);
// const node7= new TreeNode(9);

//node1.left = node2;
node1.right = node3;

// node2.left = node4;
// node2.right = node5;

// node3.left=node4;
// node3.right=node5;


console.log(maxDepth(node1))