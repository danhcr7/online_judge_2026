// data.js - Dữ liệu Cuộc thi & Bài tập

// Hàm hỗ trợ tạo thời gian tương đối để bạn test ngay lập tức
const now = new Date();
const getTime = (minutesToAdd) => new Date(now.getTime() + minutesToAdd * 60000).toISOString();

const allContests = [
    {
        id: "c_weekly_100",
        name: "🏆 Weekly Contest #100 (Đang diễn ra)",
        startTime: getTime(-10), // Đã bắt đầu 10 phút trước -> Vào được ngay
        duration: 90, // 90 phút
        description: "Cuộc thi thử nghiệm kỹ năng thuật toán cơ bản.",
        problems: [
            // --- BÀI 1 ---
            {
                id: 101,
                title: "1. Two Sum",
                difficulty: "Easy",
                description: `<p>Cho mảng <code>nums</code> và số nguyên <code>target</code>, tìm hai số có tổng bằng target.</p>`,
                examples: [
                    { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" }
                ],
                testcases: [
                    { input: "[2,7,11,15], 9", expected: "[0,1]", hidden: false },
                    { input: "[3,2,4], 6", expected: "[1,2]", hidden: false },
                    { input: "[3,3], 6", expected: "[0,1]", hidden: true }
                ],
                templates: {
                    'cpp': `#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Code bài 1\n    }\n};`,
                    'java': `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}`,
                    'python': `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass`,
                    'javascript': `var twoSum = function(nums, target) {\n    \n};`
                }
            },
            // --- BÀI 2 ---
            {
                id: 102,
                title: "2. Palindrome Number",
                difficulty: "Medium",
                description: `<p>Kiểm tra số nguyên <code>x</code> có phải là số đối xứng không.</p>`,
                examples: [{ input: "x = 121", output: "true" }],
                testcases: [
                    { input: "121", expected: "true", hidden: false },
                    { input: "-121", expected: "false", hidden: false }
                ],
                templates: {
                    'cpp': `class Solution {\npublic:\n    bool isPalindrome(int x) {\n        // Code bài 2\n    }\n};`,
                    'java': `class Solution {\n    public boolean isPalindrome(int x) {\n        return false;\n    }\n}`,
                    'python': `class Solution:\n    def isPalindrome(self, x: int) -> bool:\n        pass`,
                    'javascript': `var isPalindrome = function(x) {\n    \n};`
                }
            }
        ]
    },
    {
        id: "c_weekly_101",
        name: "🔒 Future Contest (Chưa bắt đầu)",
        startTime: getTime(60), // Bắt đầu sau 60 phút nữa -> SẼ BỊ KHÓA
        duration: 120,
        description: "Cuộc thi nâng cao dành cho các cao thủ.",
        problems: [] // Dữ liệu bài tập sẽ load khi mở (ở đây để trống demo)
    },
    {
        id: "c_tet_holiday",
        name: "🌸 Tet Holiday Special",
        startTime: getTime(-200), // Đã kết thúc
        duration: 120,
        description: "Code xuyên Tết.",
        problems: [] 
    }
];
