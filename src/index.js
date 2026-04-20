function kthLargest(nums, k) {
    return nums.sort((a, b) => b - a)[k - 1];
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(kthLargest([3, 2, 1, 5, 6, 4], 3)); // 4
console.log(kthLargest([3, 2, 1, 5, 6, 4], 6)); // 1
```

```javascript
function kthLargest(nums, k) {
    return quickSelect(nums, 0, nums.length - 1, k - 1);
}

function quickSelect(nums, low, high, k) {
    if (low === high) {
        return nums[low];
    }
    let pivotIndex = partition(nums, low, high);
    if (k === pivotIndex) {
        return nums[k];
    } else if (k < pivotIndex) {
        return quickSelect(nums, low, pivotIndex - 1, k);
    } else {
        return quickSelect(nums, pivotIndex + 1, high, k);
    }
}

function partition(nums, low, high) {
    let pivot = nums[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (nums[j] > pivot) {
            i++;
            [nums[i], nums[j]] = [nums[j], nums[i]];
        }
    }
    [nums[i + 1], nums[high]] = [nums[high], nums[i + 1]];
    return i + 1;
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(kthLargest([3, 2, 1, 5, 6, 4], 3)); // 4
console.log(kthLargest([3, 2, 1, 5, 6, 4], 6)); // 1
```

```javascript
function kthLargest(nums, k) {
    let heap = new MaxHeap();
    for (let num of nums) {
        heap.insert(num);
    }
    for (let i = 0; i < k - 1; i++) {
        heap.extractMax();
    }
    return heap.extractMax();
}

class MaxHeap {
    constructor() {
        this.heap = [];
    }

    insert(val) {
        this.heap.push(val);
        this.heapifyUp(this.heap.length - 1);
    }

    extractMax() {
        if (this.heap.length === 0) {
            return null;
        }
        if (this.heap.length === 1) {
            return this.heap.pop();
        }
        let max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown(0);
        return max;
    }

    heapifyUp(index) {
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex] >= this.heap[index]) {
                break;
            }
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    heapifyDown(index) {
        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let largest = index;
            if (leftChildIndex < this.heap.length && this.heap[leftChildIndex] > this.heap[largest]) {
                largest = leftChildIndex;
            }
            if (rightChildIndex < this.heap.length && this.heap[rightChildIndex] > this.heap[largest]) {
                largest = rightChildIndex;
            }
            if (largest === index) {
                break;
            }
            [this.heap[largest], this.heap[index]] = [this.heap[index], this.heap[largest]];
            index = largest;
        }
    }
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(kthLargest([3, 2, 1, 5, 6, 4], 3)); // 4
console.log(kthLargest([3, 2, 1, 5, 6, 4], 6)); // 1
