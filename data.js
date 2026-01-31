// data.js - Dữ liệu bài tập & Test Cases
const contestData = [
    {
        id: 101,
        title: "1. Two Sum",
        difficulty: "Easy",
        description: `
            <p>Cho một mảng các số nguyên <code>nums</code> và một số nguyên <code>target</code>, hãy trả về chỉ số của hai số sao cho tổng của chúng bằng <code>target</code>.</p>
            <p><strong>Yêu cầu:</strong> Bạn không được sử dụng cùng một phần tử hai lần.</p>
        `,
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Vì 2 + 7 = 9." },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
        ],
        // --- DANH SÁCH TEST CASE DÙNG ĐỂ CHẤM ---
        testcases: [
            { input: "[2,7,11,15], 9", expected: "[0,1]", hidden: false },
            { input: "[3,2,4], 6", expected: "[1,2]", hidden: false },
            { input: "[3,3], 6", expected: "[0,1]", hidden: true },
            { input: "Large array (10^4 elements)", expected: "[9998, 9999]", hidden: true }
        ],
        templates: {
            'cpp': `#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Viết code bài 1 tại đây\n    }\n};`,
            'java': `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}`,
            'python': `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass`,
            'javascript': `var twoSum = function(nums, target) {\n    \n};`
        }
    },
    {
        id: 102,
        title: "2. Palindrome Number",
        difficulty: "Medium",
        description: `
            <p>Cho một số nguyên <code>x</code>, trả về <code>true</code> nếu <code>x</code> là số đối xứng (đọc xuôi ngược giống nhau).</p>
            <p>Ví dụ: 121 là đối xứng, nhưng -121 thì không.</p>
        `,
        examples: [
            { input: "x = 121", output: "true" },
            { input: "x = 10", output: "false" }
        ],
        testcases: [
            { input: "121", expected: "true", hidden: false },
            { input: "-121", expected: "false", hidden: false },
            { input: "10", expected: "false", hidden: false },
            { input: "0", expected: "true", hidden: true },
            { input: "1234321", expected: "true", hidden: true }
        ],
        templates: {
            'cpp': `class Solution {\npublic:\n    bool isPalindrome(int x) {\n        // Viết code bài 2 tại đây\n    }\n};`,
            'java': `class Solution {\n    public boolean isPalindrome(int x) {\n        return false;\n    }\n}`,
            'python': `class Solution:\n    def isPalindrome(self, x: int) -> bool:\n        pass`,
            'javascript': `var isPalindrome = function(x) {\n    \n};`
        }
    },
    {
        id: 103,
        title: "3. Median of Two Sorted Arrays",
        difficulty: "Hard",
        description: `
            <p>Cho hai mảng đã sắp xếp <code>nums1</code> và <code>nums2</code>. Hãy tìm trung vị của hai mảng này.</p>
            <p>Độ phức tạp yêu cầu: O(log (m+n)).</p>
        `,
        examples: [
            { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000" },
            { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000" }
        ],
        testcases: [
            { input: "[1,3], [2]", expected: "2.00000", hidden: false },
            { input: "[1,2], [3,4]", expected: "2.50000", hidden: false },
            { input: "[0,0], [0,0]", expected: "0.00000", hidden: true }
        ],
        templates: {
            'cpp': `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Viết code bài 3 (Hard) tại đây\n    }\n};`,
            'java': `class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        return 0.0;\n    }\n}`,
            'python': `class Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        pass`,
            'javascript': `var findMedianSortedArrays = function(nums1, nums2) {\n    \n};`
        }
    }
];