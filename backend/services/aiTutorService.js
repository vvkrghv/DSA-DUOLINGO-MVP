/**
 * AI Tutor Service
 * In a production environment, this would integrate with OpenAI, Anthropic, or similar API
 * For MVP, we'll use a rule-based system with pattern matching
 */

class AITutorService {
  /**
   * Generate AI response based on user query
   */
  async generateResponse(userQuery, context = {}, language = "en") {
    const query = userQuery.toLowerCase().trim();

    // Extract intent
    const intent = this.extractIntent(query);

    // Generate response based on intent
    let response = "";

    switch (intent) {
      case "hint":
        response = this.generateHint(context, language);
        break;
      case "explanation":
        response = this.generateExplanation(context, language);
        break;
      case "concept":
        response = this.explainConcept(query, context, language);
        break;
      case "example":
        response = this.provideExample(context, language);
        break;
      case "approach":
        response = this.suggestApproach(context, language);
        break;
      default:
        response = this.generateGeneralResponse(query, context, language);
    }

    return {
      response,
      intent,
      language,
      timestamp: new Date(),
    };
  }

  /**
   * Extract intent from user query
   */
  extractIntent(query) {
    if (query.includes("hint") || query.includes("suggestion") || query.includes("help")) {
      return "hint";
    }
    if (query.includes("explain") || query.includes("why") || query.includes("how does")) {
      return "explanation";
    }
    if (query.includes("what is") || query.includes("concept") || query.includes("define")) {
      return "concept";
    }
    if (query.includes("example") || query.includes("show me")) {
      return "example";
    }
    if (query.includes("approach") || query.includes("strategy") || query.includes("solve")) {
      return "approach";
    }
    return "general";
  }

  /**
   * Generate hint based on context
   */
  generateHint(context, language) {
    const { topic, difficulty, problemTitle } = context;

    if (language === "hinglish") {
      if (topic === "arrays") {
        return "Arrays ke liye, ek baar socho ki tumhe kya find karna hai. Agar tumhe subarray ya sliding window chahiye, toh two pointers ya sliding window technique try karo. Time complexity optimize karne ke liye hash map bhi use kar sakte ho.";
      }
      if (topic === "trees") {
        return "Tree problems mein, usually recursion ya iterative traversal use hota hai. DFS (depth-first) ya BFS (breadth-first) approach try karo. Agar tumhe path find karna hai, toh backtracking use kar sakte ho.";
      }
      if (topic === "dynamic-programming" || topic === "dp") {
        return "DP problems mein, pehle identify karo ki problem overlapping subproblems hai ya nahi. Phir base case define karo, aur memoization ya tabulation use karo. Start karo simple recursive solution se, phir optimize karo.";
      }
      return `"${problemTitle}" problem ke liye, pehle brute force approach socho, phir optimize karo. Problem statement ko carefully padho aur constraints dekh lo.`;
    } else {
      if (topic === "arrays") {
        return "For array problems, think about what you need to find. If you need subarrays or sliding windows, try two pointers or sliding window technique. Use hash maps to optimize time complexity.";
      }
      if (topic === "trees") {
        return "For tree problems, usually recursion or iterative traversal is used. Try DFS (depth-first) or BFS (breadth-first) approach. If you need to find paths, you can use backtracking.";
      }
      if (topic === "dynamic-programming" || topic === "dp") {
        return "In DP problems, first identify if the problem has overlapping subproblems. Then define base cases and use memoization or tabulation. Start with a simple recursive solution, then optimize.";
      }
      return `For the "${problemTitle}" problem, first think of a brute force approach, then optimize. Read the problem statement carefully and check the constraints.`;
    }
  }

  /**
   * Generate explanation
   */
  generateExplanation(context, language) {
    const { topic } = context;

    if (language === "hinglish") {
      return `${topic} concept ko samajhne ke liye, pehle basic definition dekh lo. Phir simple examples se start karo, aur gradually complex problems solve karo. Practice karte raho taaki concept clear ho jaye.`;
    } else {
      return `To understand ${topic}, first look at the basic definition. Then start with simple examples and gradually solve complex problems. Keep practicing until the concept is clear.`;
    }
  }

  /**
   * Explain concept
   */
  explainConcept(query, context, language) {
    const concept = this.extractConcept(query);

    if (language === "hinglish") {
      const explanations = {
        "two pointers": "Two pointers technique mein, tum do pointers use karte ho jo array ya list ke different positions ko point karte hain. Yeh technique sorted arrays ya linked lists mein bahut useful hai.",
        "sliding window": "Sliding window technique mein, tum ek fixed size ka window maintain karte ho jo array par slide hota hai. Yeh subarray problems ke liye perfect hai.",
        "hash map": "Hash map ek data structure hai jo key-value pairs store karti hai. Yeh O(1) average time complexity provide karti hai search, insert, aur delete operations ke liye.",
        "recursion": "Recursion ek technique hai jahan function khud ko call karta hai. Base case define karna zaroori hai taaki infinite loop na ho.",
        "dynamic programming": "Dynamic Programming overlapping subproblems ko solve karne ka ek efficient way hai. Memoization ya tabulation use karke repeated calculations avoid karte hain.",
      };

      return explanations[concept] || `"${concept}" ek important DSA concept hai. Isko samajhne ke liye examples aur practice problems solve karo.`;
    } else {
      const explanations = {
        "two pointers": "The two pointers technique uses two pointers that point to different positions in an array or list. This technique is very useful for sorted arrays or linked lists.",
        "sliding window": "In the sliding window technique, you maintain a fixed-size window that slides over the array. This is perfect for subarray problems.",
        "hash map": "A hash map is a data structure that stores key-value pairs. It provides O(1) average time complexity for search, insert, and delete operations.",
        "recursion": "Recursion is a technique where a function calls itself. It's important to define a base case to avoid infinite loops.",
        "dynamic programming": "Dynamic Programming is an efficient way to solve overlapping subproblems. We avoid repeated calculations using memoization or tabulation.",
      };

      return explanations[concept] || `"${concept}" is an important DSA concept. Solve examples and practice problems to understand it.`;
    }
  }

  /**
   * Provide example
   */
  provideExample(context, language) {
    if (language === "hinglish") {
      return "Example ke liye, agar tumhe array mein two sum find karna hai, toh tum hash map use kar sakte ho. Pehle ek number ko check karo, phir uska complement dhoondo. Yeh O(n) time complexity mein solve ho jayega.";
    } else {
      return "For example, if you need to find two sum in an array, you can use a hash map. First check one number, then find its complement. This will solve in O(n) time complexity.";
    }
  }

  /**
   * Suggest approach
   */
  suggestApproach(context, language) {
    const { topic, difficulty } = context;

    if (language === "hinglish") {
      return `${topic} problem ko solve karne ke liye, pehle problem statement ko carefully padho. Phir constraints dekh lo, aur uske basis par approach decide karo. Brute force se start karo, phir optimize karo.`;
    } else {
      return `To solve the ${topic} problem, first read the problem statement carefully. Then check the constraints and decide the approach based on that. Start with brute force, then optimize.`;
    }
  }

  /**
   * Generate general response
   */
  generateGeneralResponse(query, context, language) {
    if (language === "hinglish") {
      return "Main aapki help karne ke liye yahan hoon! Aap mujhse hints, explanations, concepts, ya examples maang sakte ho. Kya aap specific problem par help chahiye?";
    } else {
      return "I'm here to help you! You can ask me for hints, explanations, concepts, or examples. Do you need help with a specific problem?";
    }
  }

  /**
   * Extract concept from query
   */
  extractConcept(query) {
    const concepts = [
      "two pointers",
      "sliding window",
      "hash map",
      "recursion",
      "dynamic programming",
      "backtracking",
      "greedy",
      "binary search",
      "trie",
      "graph",
    ];

    for (const concept of concepts) {
      if (query.includes(concept)) {
        return concept;
      }
    }

    return query.split(" ").slice(-2).join(" ");
  }
}

export default new AITutorService();

