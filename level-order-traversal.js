
 
 function TreeNode(val) {
     this.val = val;
     this.left = this.right = null;
 }

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) {
  
  if(root.val < p.val && root.val < q.val){ 
    return lowestCommonAncestor(root.right,p,q)
  }

  if(root.val > p.val && root.val > q.val){
    return lowestCommonAncestor(root.left,p,q)
  }

  return root
};


let root1=new TreeNode(1)
let root2=new TreeNode(2)
let root3=new TreeNode(3)
let root4=new TreeNode(6)
let root5=new TreeNode(2)
let root6=new TreeNode(0)
let root7=new TreeNode(8)
let root8=new TreeNode(7)
let root9=new TreeNode(4)

root1.left=root2
root1.right=root3

let n1= new TreeNode(2)
let n2= new TreeNode(3)
// root2.left=root4
// root2.right=root5


// root3.left=root6
// root3.right=root7

// root5.left=root8
// root5.right=root9
//console.log(lowestCommonAncestor(root1,5,1))
console.log(lowestCommonAncestor(root1,n1,n2))