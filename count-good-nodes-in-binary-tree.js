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
 * @return {number}
 */
var goodNodes = function(root) {
  
    let goodNodeCount=0

    function helper(root,maximumSoFar){
      if(!root){
        return 
      }
      if(root.val>=maximumSoFar){
        goodNodeCount++
        maximumSoFar=root.val
      }
      if(root.left){
        helper(root.left,maximumSoFar)
      }
      if(root.right){
        helper(root.right,maximumSoFar)
      }
    }

    helper(root,root.val)

    return goodNodeCount
};