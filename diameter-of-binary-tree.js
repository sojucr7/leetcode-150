function TreeNode(val, left, right) {
     this.val = (val===undefined ? 0 : val)
     this.left = (left===undefined ? null : left)
     this.right = (right===undefined ? null : right)
}

var diameterOfBinaryTree = function(root) {
    
    let diameter=0


    function helper(root){

        if(!root){
            return 0
        }

        let leftDiameter=helper(root.left)

        let rightDiameter=helper(root.right)

        let d=leftDiameter+rightDiameter

        diameter=Math.max(diameter,d)

        return 1+Math.max(leftDiameter,rightDiameter)
    }

    helper(root)

    return diameter
};



let root1=new TreeNode(1)
let root2=new TreeNode(2)
let root3=new TreeNode(3)
let root4=new TreeNode(4)
let root5=new TreeNode(5)

root1.left=root2
// root1.right=root3

// root2.left=root4
// root2.right=root5

console.log(diameterOfBinaryTree(root1))