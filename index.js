// Node class for Binary Search Tree
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Tree class for Binary Search Tree
class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    // Build a balanced binary search tree from array
    buildTree(array) {
        if (!array || array.length === 0) return null;
        
        // Remove duplicates and sort the array
        const sortedUniqueArray = [...new Set(array)].sort((a, b) => a - b);
        
        // Recursive function to build balanced BST
        const buildBalancedTree = (arr, start = 0, end = arr.length - 1) => {
            if (start > end) return null;
            
            const mid = Math.floor((start + end) / 2);
            const node = new Node(arr[mid]);
            
            node.left = buildBalancedTree(arr, start, mid - 1);
            node.right = buildBalancedTree(arr, mid + 1, end);
            
            return node;
        };
        
        return buildBalancedTree(sortedUniqueArray);
    }

    // Insert a value into the BST
    insert(value) {
        const insertRecursive = (node, value) => {
            if (node === null) {
                return new Node(value);
            }
            
            if (value < node.data) {
                node.left = insertRecursive(node.left, value);
            } else if (value > node.data) {
                node.right = insertRecursive(node.right, value);
            }
            // If value equals node.data, don't insert (no duplicates)
            
            return node;
        };
        
        this.root = insertRecursive(this.root, value);
    }

    // Delete a value from the BST
    deleteItem(value) {
        const deleteRecursive = (node, value) => {
            if (node === null) return null;
            
            if (value < node.data) {
                node.left = deleteRecursive(node.left, value);
            } else if (value > node.data) {
                node.right = deleteRecursive(node.right, value);
            } else {
                // Node to delete found
                
                // Case 1: Node has no children (leaf node)
                if (node.left === null && node.right === null) {
                    return null;
                }
                
                // Case 2: Node has one child
                if (node.left === null) {
                    return node.right;
                }
                if (node.right === null) {
                    return node.left;
                }
                
                // Case 3: Node has two children
                // Find the inorder successor (smallest in right subtree)
                let successor = node.right;
                while (successor.left !== null) {
                    successor = successor.left;
                }
                
                // Replace node's data with successor's data
                node.data = successor.data;
                
                // Delete the successor
                node.right = deleteRecursive(node.right, successor.data);
            }
            
            return node;
        };
        
        this.root = deleteRecursive(this.root, value);
    }

    // Find a node with the given value
    find(value) {
        const findRecursive = (node, value) => {
            if (node === null || node.data === value) {
                return node;
            }
            
            if (value < node.data) {
                return findRecursive(node.left, value);
            } else {
                return findRecursive(node.right, value);
            }
        };
        
        return findRecursive(this.root, value);
    }

    // Level order traversal (breadth-first)
    levelOrderForEach(callback) {
        if (!callback) {
            throw new Error("A callback function is required");
        }
        
        if (this.root === null) return;
        
        const queue = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift();
            callback(node);
            
            if (node.left !== null) queue.push(node.left);
            if (node.right !== null) queue.push(node.right);
        }
    }

    // Inorder traversal (left, root, right)
    inOrderForEach(callback) {
        if (!callback) {
            throw new Error("A callback function is required");
        }
        
        const inOrderRecursive = (node) => {
            if (node === null) return;
            
            inOrderRecursive(node.left);
            callback(node);
            inOrderRecursive(node.right);
        };
        
        inOrderRecursive(this.root);
    }

    // Preorder traversal (root, left, right)
    preOrderForEach(callback) {
        if (!callback) {
            throw new Error("A callback function is required");
        }
        
        const preOrderRecursive = (node) => {
            if (node === null) return;
            
            callback(node);
            preOrderRecursive(node.left);
            preOrderRecursive(node.right);
        };
        
        preOrderRecursive(this.root);
    }

    // Postorder traversal (left, right, root)
    postOrderForEach(callback) {
        if (!callback) {
            throw new Error("A callback function is required");
        }
        
        const postOrderRecursive = (node) => {
            if (node === null) return;
            
            postOrderRecursive(node.left);
            postOrderRecursive(node.right);
            callback(node);
        };
        
        postOrderRecursive(this.root);
    }

    // Get height of a node (edges to deepest leaf)
    height(value) {
        const node = this.find(value);
        if (node === null) return null;
        
        const getHeight = (node) => {
            if (node === null) return -1;
            
            const leftHeight = getHeight(node.left);
            const rightHeight = getHeight(node.right);
            
            return Math.max(leftHeight, rightHeight) + 1;
        };
        
        return getHeight(node);
    }

    // Get depth of a node (edges from root)
    depth(value) {
        const getDepth = (node, value, currentDepth = 0) => {
            if (node === null) return null;
            
            if (node.data === value) return currentDepth;
            
            if (value < node.data) {
                return getDepth(node.left, value, currentDepth + 1);
            } else {
                return getDepth(node.right, value, currentDepth + 1);
            }
        };
        
        return getDepth(this.root, value);
    }

    // Check if the tree is balanced
    isBalanced() {
        const checkBalance = (node) => {
            if (node === null) return { balanced: true, height: -1 };
            
            const left = checkBalance(node.left);
            const right = checkBalance(node.right);
            
            const balanced = left.balanced && 
                           right.balanced && 
                           Math.abs(left.height - right.height) <= 1;
            
            const height = Math.max(left.height, right.height) + 1;
            
            return { balanced, height };
        };
        
        return checkBalance(this.root).balanced;
    }

    // Rebalance the tree
    rebalance() {
        const values = [];
        
        // Collect all values using inorder traversal
        this.inOrderForEach(node => values.push(node.data));
        
        // Rebuild the tree with collected values
        this.root = this.buildTree(values);
    }

    // Helper method to get all values in different orders
    getAllValues(order = 'inorder') {
        const values = [];
        const callback = (node) => values.push(node.data);
        
        switch (order.toLowerCase()) {
            case 'level':
                this.levelOrderForEach(callback);
                break;
            case 'preorder':
                this.preOrderForEach(callback);
                break;
            case 'postorder':
                this.postOrderForEach(callback);
                break;
            case 'inorder':
            default:
                this.inOrderForEach(callback);
                break;
        }
        
        return values;
    }
}

// Pretty print function for visualization
const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
        return;
    }
    if (node.right !== null) {
        prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
        prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
};

// Helper function to generate random numbers
function generateRandomArray(size, max = 100) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

// ==============================================
// DRIVER SCRIPT
// ==============================================

console.log("=== BINARY SEARCH TREE DRIVER SCRIPT ===\n");

// 1. Create a binary search tree from random numbers < 100
console.log("1. Creating binary search tree from random numbers < 100");
const randomArray = generateRandomArray(15, 100);
console.log("Random array:", randomArray);

const bst = new Tree(randomArray);
console.log("\nCreated BST:");
prettyPrint(bst.root);

// 2. Confirm that the tree is balanced
console.log("\n2. Checking if tree is balanced:");
console.log("Is balanced:", bst.isBalanced());

// 3. Print out all elements in different orders
console.log("\n3. Printing elements in different traversal orders:");
console.log("Level order:   ", bst.getAllValues('level'));
console.log("Pre order:     ", bst.getAllValues('preorder'));
console.log("Post order:    ", bst.getAllValues('postorder'));
console.log("In order:      ", bst.getAllValues('inorder'));

// 4. Unbalance the tree by adding several numbers > 100
console.log("\n4. Unbalancing tree by adding numbers > 100:");
const largeNumbers = [150, 200, 175, 190, 250, 300, 275];
largeNumbers.forEach(num => {
    bst.insert(num);
    console.log(`Inserted: ${num}`);
});

console.log("\nUnbalanced BST:");
prettyPrint(bst.root);

// 5. Confirm that the tree is unbalanced
console.log("\n5. Checking if tree is unbalanced:");
console.log("Is balanced:", bst.isBalanced());

// 6. Balance the tree by calling rebalance
console.log("\n6. Rebalancing the tree:");
bst.rebalance();
console.log("Tree rebalanced!");

console.log("\nRebalanced BST:");
prettyPrint(bst.root);

// 7. Confirm that the tree is balanced
console.log("\n7. Checking if tree is balanced after rebalancing:");
console.log("Is balanced:", bst.isBalanced());

// 8. Print out all elements in different orders
console.log("\n8. Printing elements in different traversal orders after rebalancing:");
console.log("Level order:   ", bst.getAllValues('level'));
console.log("Pre order:     ", bst.getAllValues('preorder'));
console.log("Post order:    ", bst.getAllValues('postorder'));
console.log("In order:      ", bst.getAllValues('inorder'));

// ==============================================
// ADDITIONAL TESTING
// ==============================================

console.log("\n=== ADDITIONAL METHOD TESTING ===\n");

// Test insert and find
console.log("Testing insert and find:");
bst.insert(42);
bst.insert(99);
console.log("Inserted 42 and 99");
console.log("Find 42:", bst.find(42) ? "Found" : "Not found");
console.log("Find 99:", bst.find(99) ? "Found" : "Not found");
console.log("Find 500:", bst.find(500) ? "Found" : "Not found");

// Test height and depth
console.log("\nTesting height and depth:");
const rootValue = bst.root.data;
console.log(`Root value: ${rootValue}`);
console.log(`Height of root (${rootValue}):`, bst.height(rootValue));
console.log(`Depth of root (${rootValue}):`, bst.depth(rootValue));

if (bst.root.left) {
    const leftValue = bst.root.left.data;
    console.log(`Height of left child (${leftValue}):`, bst.height(leftValue));
    console.log(`Depth of left child (${leftValue}):`, bst.depth(leftValue));
}

// Test delete
console.log("\nTesting delete:");
console.log("Before delete:");
prettyPrint(bst.root);

// Delete a leaf node
const leafValues = bst.getAllValues('inorder').slice(-3, -1); // Get some values to delete
if (leafValues.length > 0) {
    console.log(`\nDeleting ${leafValues[0]}:`);
    bst.deleteItem(leafValues[0]);
    prettyPrint(bst.root);
}

// Test error handling
console.log("\nTesting error handling:");
try {
    bst.levelOrderForEach(); // No callback
} catch (error) {
    console.log("Error caught:", error.message);
}

try {
    bst.inOrderForEach(); // No callback
} catch (error) {
    console.log("Error caught:", error.message);
}

// Test with edge cases
console.log("\nTesting edge cases:");
const emptyTree = new Tree([]);
console.log("Empty tree root:", emptyTree.root);
console.log("Empty tree is balanced:", emptyTree.isBalanced());

const singleNodeTree = new Tree([50]);
console.log("Single node tree:");
prettyPrint(singleNodeTree.root);
console.log("Single node tree is balanced:", singleNodeTree.isBalanced());

console.log("\n=== ALL TESTS COMPLETED ===");