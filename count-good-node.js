function TreeNode(val, left, right) {
     this.val = (val===undefined ? 0 : val)
     this.left = (left===undefined ? null : left)
     this.right = (right===undefined ? null : right)
}



var goodNodes = function(root) {
    function dfs(node, maxSoFar) {
        if (!node) return 0;

        let good = node.val >= maxSoFar ? 1 : 0;
        const newMax = Math.max(maxSoFar, node.val);

        return good + dfs(node.left, newMax) + dfs(node.right, newMax);
    }

    return dfs(root, root.val);
};





let root1=new TreeNode(3)
let root2=new TreeNode(3)
let root3=new TreeNode(4)
let root4=new TreeNode(2)
let root5=new TreeNode(5)
let root6=new TreeNode(1)



console.log(goodNodes(root1))