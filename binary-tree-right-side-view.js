



 function TreeNode(val, left, right) {
     this.val = (val===undefined ? 0 : val)
     this.left = (left===undefined ? null : left)
     this.right = (right===undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var rightSideView = function(root) {
    if(!root){
      return []
  }

  const stack=[[root,0]]

  const output=[]
  while(stack.length){

    let [current,level]=stack.pop()

    output[level]=current.val
 

    if(current.right){
      stack.push([current.right,level+1])
    }

    if(current.left){
      stack.push([current.left,level+1])
    }

   

  }

  return output
};


let root1=new TreeNode(1)
let root2=new TreeNode(2)
let root3=new TreeNode(3)
let root4=new TreeNode(4)
let root5=new TreeNode(5)
let root6=new TreeNode(0)
let root7=new TreeNode(8)
let root8=new TreeNode(7)
let root9=new TreeNode(4)

root1.left=root2
root1.right=root3
root2.left=root4
root4.left=root5

console.log(rightSideView(root1))