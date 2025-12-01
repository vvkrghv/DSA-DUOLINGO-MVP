import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./models/Problem.js";
import User from "./models/User.js";

dotenv.config();

const problems = [
  {
    title: "Two Sum",
    slug: "two-sum",
    description: {
      en: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
      hinglish: "Ek array diya hai integers ka aur ek target. Do numbers dhoondo jo add karke target banaye. Har input ka exactly ek solution hoga.",
    },
    difficulty: "easy",
    topics: ["arrays", "hash-map"],
    subtopics: ["two-pointers"],
    constraints: "2 <= nums.length <= 10^4",
    examples: [
      {
        input: "[2,7,11,15]",
        output: "[0,1]",
        explanation: {
          en: "Because nums[0] + nums[1] == 9, we return [0, 1].",
          hinglish: "Kyunki nums[0] + nums[1] == 9, isliye [0, 1] return karte hain.",
        },
      },
    ],
    testCases: [
      {
        input: "[2,7,11,15]",
        expectedOutput: "[0,1]",
        isHidden: false,
      },
      {
        input: "[3,2,4]",
        expectedOutput: "[1,2]",
        isHidden: true,
      },
    ],
    hints: [
      {
        level: 1,
        hint: {
          en: "Try using a hash map to store numbers and their indices.",
          hinglish: "Hash map use karo numbers aur unke indices store karne ke liye.",
        },
      },
      {
        level: 2,
        hint: {
          en: "For each number, check if (target - number) exists in the hash map.",
          hinglish: "Har number ke liye, check karo ki (target - number) hash map mein hai ya nahi.",
        },
      },
    ],
    solutionNotes: {
      en: "Use a hash map to store each number and its index. For each number, check if the complement (target - number) exists in the map.",
      hinglish: "Hash map use karo har number aur uska index store karne ke liye. Har number ke liye, check karo ki complement (target - number) map mein hai ya nahi.",
    },
    starterCode: {
      javascript: "function solve(nums, target) {\n  // Your code here\n  return [];\n}",
    },
    ladder: "arrays",
    ladderPosition: 1,
    companyTags: ["google", "amazon", "microsoft"],
  },
  {
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    description: {
      en: "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction.",
      hinglish: "Ek array diya hai prices ka, jahan prices[i] ith day ka stock price hai. Ek din buy karo aur future mein ek din sell karo. Maximum profit nikalo.",
    },
    difficulty: "easy",
    topics: ["arrays", "dynamic-programming"],
    subtopics: ["greedy"],
    examples: [
      {
        input: "[7,1,5,3,6,4]",
        output: "5",
        explanation: {
          en: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
          hinglish: "Day 2 par buy karo (price = 1) aur day 5 par sell karo (price = 6), profit = 5.",
        },
      },
    ],
    testCases: [
      {
        input: "[7,1,5,3,6,4]",
        expectedOutput: "5",
        isHidden: false,
      },
    ],
    hints: [
      {
        level: 1,
        hint: {
          en: "Keep track of the minimum price seen so far.",
          hinglish: "Ab tak ka minimum price track karo.",
        },
      },
    ],
    solutionNotes: {
      en: "Iterate through prices, keep track of minimum price and maximum profit.",
      hinglish: "Prices par iterate karo, minimum price aur maximum profit track karo.",
    },
    starterCode: {
      javascript: "function solve(prices) {\n  // Your code here\n  return 0;\n}",
    },
    ladder: "arrays",
    ladderPosition: 2,
    companyTags: ["amazon", "microsoft"],
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    description: {
      en: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      hinglish: "Ek string di hai brackets ki. Check karo ki valid hai ya nahi.",
    },
    difficulty: "easy",
    topics: ["strings", "stack"],
    examples: [
      {
        input: "\"()\"",
        output: "true",
        explanation: {
          en: "The string has valid parentheses.",
          hinglish: "String mein valid parentheses hain.",
        },
      },
    ],
    testCases: [
      {
        input: "\"()\"",
        expectedOutput: "true",
        isHidden: false,
      },
      {
        input: "\"()[]{}\"",
        expectedOutput: "true",
        isHidden: true,
      },
    ],
    hints: [
      {
        level: 1,
        hint: {
          en: "Use a stack to keep track of opening brackets.",
          hinglish: "Stack use karo opening brackets track karne ke liye.",
        },
      },
    ],
    solutionNotes: {
      en: "Use a stack. Push opening brackets, pop when you see matching closing brackets.",
      hinglish: "Stack use karo. Opening brackets push karo, matching closing bracket milne par pop karo.",
    },
    starterCode: {
      javascript: "function solve(s) {\n  // Your code here\n  return false;\n}",
    },
    ladder: "strings",
    ladderPosition: 1,
    companyTags: ["google", "amazon"],
  },
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    description: {
      en: "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
      hinglish: "Ek array di hai. Contiguous subarray dhoondo jiska sum maximum ho.",
    },
    difficulty: "medium",
    topics: ["arrays", "dynamic-programming"],
    subtopics: ["divide-and-conquer"],
    examples: [
      {
        input: "[-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: {
          en: "[4,-1,2,1] has the largest sum = 6.",
          hinglish: "[4,-1,2,1] ka sum = 6 maximum hai.",
        },
      },
    ],
    testCases: [
      {
        input: "[-2,1,-3,4,-1,2,1,-5,4]",
        expectedOutput: "6",
        isHidden: false,
      },
    ],
    hints: [
      {
        level: 1,
        hint: {
          en: "Think about what happens when you have a negative prefix sum.",
          hinglish: "Socho ki negative prefix sum hone par kya hota hai.",
        },
      },
    ],
    solutionNotes: {
      en: "Kadane's algorithm: if current sum becomes negative, reset it to 0.",
      hinglish: "Kadane's algorithm: agar current sum negative ho jaye, 0 kar do.",
    },
    starterCode: {
      javascript: "function solve(nums) {\n  // Your code here\n  return 0;\n}",
    },
    ladder: "arrays",
    ladderPosition: 3,
    companyTags: ["google", "amazon", "microsoft", "meta"],
  },
  {
    title: "Binary Tree Inorder Traversal",
    slug: "binary-tree-inorder-traversal",
    description: {
      en: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
      hinglish: "Binary tree ka root diya hai. Inorder traversal return karo.",
    },
    difficulty: "easy",
    topics: ["trees"],
    subtopics: ["dfs"],
    examples: [
      {
        input: "[1,null,2,3]",
        output: "[1,3,2]",
        explanation: {
          en: "Inorder: left, root, right",
          hinglish: "Inorder: left, root, right",
        },
      },
    ],
    testCases: [
      {
        input: "[1,null,2,3]",
        expectedOutput: "[1,3,2]",
        isHidden: false,
      },
    ],
    hints: [
      {
        level: 1,
        hint: {
          en: "Use recursion or a stack for iterative solution.",
          hinglish: "Recursion ya stack use karo iterative solution ke liye.",
        },
      },
    ],
    solutionNotes: {
      en: "Recursively traverse left subtree, visit root, then traverse right subtree.",
      hinglish: "Pehle left subtree, phir root, phir right subtree.",
    },
    starterCode: {
      javascript: "function solve(root) {\n  // Your code here\n  return [];\n}",
    },
    ladder: "trees",
    ladderPosition: 1,
    companyTags: ["google", "microsoft"],
  },
];

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017", {
      dbName: "DSA_DUOLINGO",
    });
    console.log("✅ Connected to MongoDB");

    // Clear existing problems
    await Problem.deleteMany({});
    console.log("✅ Cleared existing problems");

    // Insert problems
    await Problem.insertMany(problems);
    console.log(`✅ Inserted ${problems.length} problems`);

    // Create a test user (optional)
    const testUser = await User.findOne({ email: "test@example.com" });
    if (!testUser) {
      await User.create({
        username: "testuser",
        email: "test@example.com",
        password: "password123",
        fullName: "Test User",
      });
      console.log("✅ Created test user (test@example.com / password123)");
    }

    console.log("✅ Seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
}

seed();

