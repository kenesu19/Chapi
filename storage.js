import { randomUUID } from "crypto";

// Binary Search Tree Node for organizing products by price
class TreeNode {
  constructor(product) {
    this.product = product;
    this.left = null;
    this.right = null;
  }
}

// Binary Search Tree for efficient product organization
class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(product) {
    const newNode = new TreeNode(product);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    let current = this.root;
    while (true) {
      if (product.price < current.product.price) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  // In-order traversal returns products sorted by price
  inOrderTraversal(node = this.root, result = []) {
    if (node) {
      this.inOrderTraversal(node.left, result);
      result.push(node.product);
      this.inOrderTraversal(node.right, result);
    }
    return result;
  }
}

// Hash Table for fast product lookup by name
class HashTable {
  constructor(size = 100) {
    this.size = size;
    this.table = new Array(size);
  }

  // Simple hash function using ASCII values
  hash(key) {
    let hashValue = 0;
    for (let i = 0; i < key.length; i++) {
      hashValue += key.charCodeAt(i);
    }
    return hashValue % this.size;
  }

  set(key, value) {
    const index = this.hash(key);
    if (!this.table[index]) {
      this.table[index] = [];
    }
    this.table[index].push({ key, value });
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.table[index];
    if (!bucket) return null;
    const item = bucket.find(item => item.key === key);
    return item ? item.value : null;
  }

  // Check if product name exists (duplicate detection)
  has(key) {
    return this.get(key) !== null;
  }
}

export class MemStorage {
  constructor() {
    this.products = [];
    this.bst = new BinarySearchTree(); // Binary Search Tree for price-based sorting
    this.hashTable = new HashTable(); // Hash Table for fast name lookup
  }

  async getAllProducts() {
    return this.products;
  }

  // Get products sorted by price using Binary Search Tree
  async getProductsSortedByBST() {
    return this.bst.inOrderTraversal();
  }

  // Check for duplicate product names using Hash Table
  checkDuplicateName(name) {
    return this.hashTable.has(name.toLowerCase());
  }

  async createProduct(insertProduct) {
    const id = randomUUID();
    const createdAt = new Date();
    const product = { 
      ...insertProduct, 
      id,
      createdAt,
      stockQuantity: insertProduct.stockQuantity ?? 0,
      expirationDate: insertProduct.expirationDate || null
    };
    
    // Add to products array (FIFO order)
    this.products.unshift(product);
    
    // Add to Binary Search Tree for price-based sorting
    this.bst.insert(product);
    
    // Add to Hash Table for fast name lookup
    this.hashTable.set(product.name.toLowerCase(), product);
    
    return product;
  }

  async updateProduct(id, updates) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return null;

    const oldProduct = this.products[index];
    const updatedProduct = { ...oldProduct, ...updates };

    // Update in products array
    this.products[index] = updatedProduct;

    // Rebuild BST (simple approach for in-memory storage)
    this.bst = new BinarySearchTree();
    this.products.forEach(product => this.bst.insert(product));

    // Update hash table if name changed
    if (updates.name && updates.name !== oldProduct.name) {
      // Note: Simple implementation - in production, you'd properly handle hash collisions
      this.hashTable.set(updatedProduct.name.toLowerCase(), updatedProduct);
    }

    return updatedProduct;
  }

  async deleteProduct(id) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return false;

    const product = this.products[index];
    
    // Remove from products array
    this.products.splice(index, 1);

    // Rebuild BST
    this.bst = new BinarySearchTree();
    this.products.forEach(p => this.bst.insert(p));

    return true;
  }
}

export const storage = new MemStorage();
