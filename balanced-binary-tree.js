function TreeNode(val, left, right) {
     this.val = (val===undefined ? 0 : val)
     this.left = (left===undefined ? null : left)
     this.right = (right===undefined ? null : right)
}

function getHeight(root){
    if(!root){
        return 0
    }
    return 1+Math.max(getHeight(root.left),getHeight(root.right))

}

var isBalanced = function(root) {
    
    if(!root){
        return true
    }

    const leftHeight=getHeight(root.left)

    const rightHeight=getHeight(root.right)

    if(Math.abs(leftHeight-rightHeight)>1){
        return false
    }

    return isBalanced(root.left) && isBalanced(root.right)
};





let root1=new TreeNode(1)
let root2=new TreeNode(2)
let root3=new TreeNode(3)
let root4=new TreeNode(4)
let root5=new TreeNode(5)

root1.left=root2
root1.right=root3

root3.left=root4
root3.right=root5

console.log(isBalanced(root1))