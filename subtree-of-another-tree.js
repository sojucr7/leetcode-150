function TreeNode(val, left, right) {
     this.val = (val===undefined ? 0 : val)
     this.left = (left===undefined ? null : left)
     this.right = (right===undefined ? null : right)
}

var isSameTree = (root1,root2) =>{

    if(root1==null && root2==null){
        return true
    }

    if(root1?.val != root2?.val){
        return false
    }


    return isSameTree(root1.left,root2.left) && isSameTree(root1.right,root2.right)
}

var isSubtree = function(root, subRoot) {
    
    if(!root){
        return false
    }

    if(isSameTree(root,subRoot)){
        return true
    }

    return isSubtree(root.left,subRoot) || isSubtree(root.right,subRoot)
};





let root1=new TreeNode(3)
let root2=new TreeNode(4)
let root3=new TreeNode(5)
let root4=new TreeNode(1)
let root5=new TreeNode(2)


root1.left=root2
root1.right=root3
root2.left=root4
root2.right=root5


let root1_1=new TreeNode(4)
let root2_1=new TreeNode(1)
let root3_1=new TreeNode(2)


root1_1.left=root2_1
root1_1.right=root3_1


console.log(isSubtree(root1,root1_1))