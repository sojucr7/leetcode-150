function TreeNode(val, left, right) {
    this.val = (val===undefined ? 0 : val)
    this.left = (left===undefined ? null : left)
    this.right = (right===undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {number}
 */
var isValidBST = function(root) {
  

  function validate(root,min,max){

    if(!root){
      return true
    }

    if(root.val<=min ||root.val>=max){
      return false
    }

    return validate(root.left,min,root.val) && validate(root.right,root.val,max)
  }
  return validate(root,-Infinity,Infinity)

};

let root1=new TreeNode(2)
let root2=new TreeNode(5)
let root3=new TreeNode(3)
let root4=new TreeNode(3)
let root5=new TreeNode(6)

root1.left=root2
root1.right=root3
// root3.left=root4
// root3.right=root5

console.log(isValidBST(root1))