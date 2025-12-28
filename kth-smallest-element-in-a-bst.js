function TreeNode(val, left, right) {
    this.val = (val===undefined ? 0 : val)
    this.left = (left===undefined ? null : left)
    this.right = (right===undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {number}
 */
var kthSmallest = function(root, k) {
  
  
  function inOrder(root){

    if(!root){
      return []
    }


    return [...inOrder(root.left),root.val,...inOrder(root.right)]
  }

  const arr=inOrder(root)

  return arr[k-1]

};

let root1=new TreeNode(3)
let root2=new TreeNode(1)
let root3=new TreeNode(4)
let root4=new TreeNode(3)
let root5=new TreeNode(2)

root1.left=root2
root1.right=root3
// root3.left=root4
root2.right=root5

console.log(kthSmallest(root1,1))