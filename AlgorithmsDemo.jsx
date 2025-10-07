import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TreePine, ArrowUpDown, Hash, List } from "lucide-react";

class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return this;
    }
    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  inOrderTraversal(node = this.root, result = []) {
    if (node) {
      this.inOrderTraversal(node.left, result);
      result.push(node.value);
      this.inOrderTraversal(node.right, result);
    }
    return result;
  }
}

export default function AlgorithmsDemo() {
  const [treeInput, setTreeInput] = useState("");
  const [treeValues, setTreeValues] = useState([]);
  const [sortInput, setSortInput] = useState("");
  const [sortSteps, setSortSteps] = useState([]);
  const [hashInput, setHashInput] = useState("");
  const [hashTable, setHashTable] = useState({});

  const handleBinaryTree = () => {
    if (!treeInput.trim()) return;
    const values = treeInput.split(",").map(v => parseInt(v.trim())).filter(v => !isNaN(v));
    const bst = new BinarySearchTree();
    values.forEach(v => bst.insert(v));
    const sorted = bst.inOrderTraversal();
    setTreeValues(sorted);
  };

  const handleBubbleSort = () => {
    if (!sortInput.trim()) return;
    const arr = sortInput.split(",").map(v => parseInt(v.trim())).filter(v => !isNaN(v));
    const steps = [];
    const tempArr = [...arr];
    
    for (let i = 0; i < tempArr.length; i++) {
      for (let j = 0; j < tempArr.length - i - 1; j++) {
        if (tempArr[j] > tempArr[j + 1]) {
          [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
          steps.push([...tempArr]);
        }
      }
    }
    setSortSteps(steps);
  };

  const handleHashing = () => {
    if (!hashInput.trim()) return;
    const hashValue = hashInput.split("").reduce((acc, char) => {
      return acc + char.charCodeAt(0);
    }, 0) % 100;
    
    setHashTable(prev => ({
      ...prev,
      [hashInput]: {
        value: hashInput,
        hash: hashValue,
        timestamp: new Date().toLocaleTimeString()
      }
    }));
    setHashInput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
              How Our Algorithms Work
            </h1>
            <Badge className="bg-primary text-primary-foreground">
              Live in Production
            </Badge>
          </div>
          <p className="text-muted-foreground mb-4">
            These aren't just demos - these algorithms actually power the CHAPI inventory system!
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="border-primary/30">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <TreePine className="w-4 h-4 text-primary" />
                  <p className="font-semibold text-sm">Binary Search Tree</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Products organized by price in the backend
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary/30">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowUpDown className="w-4 h-4 text-primary" />
                  <p className="font-semibold text-sm">Bubble Sort</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Sorts products by price on /products page
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary/30">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <Hash className="w-4 h-4 text-primary" />
                  <p className="font-semibold text-sm">Hash Table</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Prevents duplicate product names instantly
                </p>
              </CardContent>
            </Card>
            <Card className="border-primary/30">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-1">
                  <List className="w-4 h-4 text-primary" />
                  <p className="font-semibold text-sm">FIFO Queue</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Shows newest products first
                </p>
              </CardContent>
            </Card>
          </div>
          <p className="text-sm text-muted-foreground">
            👇 Try the interactive demos below to see how each algorithm works:
          </p>
        </div>

        <Tabs defaultValue="tree" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="tree" data-testid="tab-binary-tree">
              <TreePine className="w-4 h-4 mr-2" />
              Binary Tree
            </TabsTrigger>
            <TabsTrigger value="sort" data-testid="tab-bubble-sort">
              <ArrowUpDown className="w-4 h-4 mr-2" />
              Bubble Sort
            </TabsTrigger>
            <TabsTrigger value="fifo" data-testid="tab-fifo">
              <List className="w-4 h-4 mr-2" />
              FIFO
            </TabsTrigger>
            <TabsTrigger value="hash" data-testid="tab-hashing">
              <Hash className="w-4 h-4 mr-2" />
              Hashing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tree">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                    Binary Search Tree
                  </CardTitle>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                    ✓ Used in Backend
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  Insert numbers and see the in-order traversal (sorted output)
                </p>
                <div className="bg-primary/5 border border-primary/20 rounded-md p-3">
                  <p className="text-xs font-semibold text-primary mb-1">💡 How we use this:</p>
                  <p className="text-xs text-muted-foreground">
                    Every product you add is automatically inserted into a BST organized by price. 
                    This allows efficient sorting and searching in the inventory system.
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter numbers separated by comma (e.g., 50, 30, 70, 20, 40)"
                    value={treeInput}
                    onChange={(e) => setTreeInput(e.target.value)}
                    data-testid="input-tree"
                  />
                  <Button onClick={handleBinaryTree} data-testid="button-tree-insert">
                    Insert
                  </Button>
                </div>
                {treeValues.length > 0 && (
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-sm font-semibold mb-2">In-Order Traversal (Sorted):</p>
                    <div className="flex flex-wrap gap-2">
                      {treeValues.map((val, idx) => (
                        <Badge key={idx} variant="secondary" className="text-lg" data-testid={`tree-value-${idx}`}>
                          {val}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sort">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                    Bubble Sort Algorithm
                  </CardTitle>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                    ✓ Used in Frontend
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  Watch how bubble sort works step by step
                </p>
                <div className="bg-primary/5 border border-primary/20 rounded-md p-3">
                  <p className="text-xs font-semibold text-primary mb-1">💡 How we use this:</p>
                  <p className="text-xs text-muted-foreground">
                    When you click "By Price" on the Products page, Bubble Sort algorithm actually sorts 
                    the products (not JavaScript's built-in sort). This demonstrates sorting in action!
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter numbers separated by comma (e.g., 64, 34, 25, 12, 22)"
                    value={sortInput}
                    onChange={(e) => setSortInput(e.target.value)}
                    data-testid="input-sort"
                  />
                  <Button onClick={handleBubbleSort} data-testid="button-bubble-sort">
                    Sort
                  </Button>
                </div>
                {sortSteps.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Sorting Steps:</p>
                    {sortSteps.map((step, idx) => (
                      <div key={idx} className="p-3 bg-muted rounded-lg" data-testid={`sort-step-${idx}`}>
                        <p className="text-xs text-muted-foreground mb-1">Step {idx + 1}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.map((val, i) => (
                            <Badge key={i} variant="outline">
                              {val}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fifo">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                    FIFO (First In, First Out)
                  </CardTitle>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                    ✓ Used Throughout
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  FIFO sorting is implemented in the Product Inventory system
                </p>
                <div className="bg-primary/5 border border-primary/20 rounded-md p-3 mb-4">
                  <p className="text-xs font-semibold text-primary mb-1">💡 How we use this:</p>
                  <p className="text-xs text-muted-foreground">
                    Products array maintains insertion order. When you click "FIFO" on the Products page, 
                    it reverses the array to show the oldest products first (true FIFO order).
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-3">How FIFO Works:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Products are stored in the order they were added</li>
                    <li>• The first product added appears first in FIFO mode</li>
                    <li>• The most recent product added appears last in FIFO mode</li>
                    <li>• Click "FIFO" button on Products page to see it in action</li>
                  </ul>
                  <div className="mt-4">
                    <Button onClick={() => window.location.href = "/products"} data-testid="button-goto-products">
                      Go to Products Page
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hash">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                    Hash Table
                  </CardTitle>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
                    ✓ Used in Backend
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  Simple hash function using ASCII values modulo 100
                </p>
                <div className="bg-primary/5 border border-primary/20 rounded-md p-3">
                  <p className="text-xs font-semibold text-primary mb-1">💡 How we use this:</p>
                  <p className="text-xs text-muted-foreground">
                    When you add a product in the Admin Panel, the Hash Table instantly checks if that 
                    product name already exists. Duplicate names are rejected with an error message - 
                    all thanks to O(1) hash lookup!
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter text to hash (e.g., Apple, Banana, Orange)"
                    value={hashInput}
                    onChange={(e) => setHashInput(e.target.value)}
                    data-testid="input-hash"
                  />
                  <Button onClick={handleHashing} data-testid="button-hash">
                    Hash
                  </Button>
                </div>
                {Object.keys(hashTable).length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Hash Table:</p>
                    <div className="grid gap-2">
                      {Object.values(hashTable).map((item, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 bg-muted rounded-lg flex items-center justify-between"
                          data-testid={`hash-item-${idx}`}
                        >
                          <div>
                            <p className="font-medium">{item.value}</p>
                            <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                          </div>
                          <Badge className="bg-primary/10 text-primary">
                            Hash: {item.hash}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
