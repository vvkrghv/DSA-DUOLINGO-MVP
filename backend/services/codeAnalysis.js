class CodeAnalysis {
  /**
   * Analyze code quality and provide feedback
   */
  analyzeCode(code, language = "javascript") {
    const feedback = {
      score: 100,
      suggestions: [],
      codeQuality: {
        score: 100,
        comments: "",
      },
    };

    // Basic static analysis
    const lines = code.split("\n");
    const totalLines = lines.length;

    // Check for comments
    const commentLines = lines.filter((line) => {
      const trimmed = line.trim();
      return trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*");
    }).length;

    const commentRatio = commentLines / totalLines;
    if (commentRatio < 0.1 && totalLines > 20) {
      feedback.suggestions.push("Consider adding more comments to explain complex logic");
      feedback.score -= 5;
    }

    // Check for long functions
    const functionMatches = code.match(/function\s+\w+\s*\([^)]*\)\s*\{/g);
    if (functionMatches) {
      functionMatches.forEach((match, index) => {
        const startIndex = code.indexOf(match);
        const functionBody = this.extractFunctionBody(code, startIndex);
        if (functionBody && functionBody.split("\n").length > 50) {
          feedback.suggestions.push(`Function ${index + 1} is too long. Consider breaking it into smaller functions.`);
          feedback.score -= 10;
        }
      });
    }

    // Check for magic numbers
    const magicNumbers = code.match(/\b\d{2,}\b/g);
    if (magicNumbers && magicNumbers.length > 3) {
      feedback.suggestions.push("Consider using named constants instead of magic numbers");
      feedback.score -= 5;
    }

    // Check for variable naming
    const singleLetterVars = code.match(/\b[a-z]\b\s*=/g);
    if (singleLetterVars && singleLetterVars.length > 5) {
      feedback.suggestions.push("Use descriptive variable names instead of single letters");
      feedback.score -= 5;
    }

    // Check for code duplication (simple check)
    const duplicatePatterns = this.findDuplicatePatterns(code);
    if (duplicatePatterns.length > 0) {
      feedback.suggestions.push("Consider refactoring duplicate code into reusable functions");
      feedback.score -= 10;
    }

    // Check for error handling
    if (!code.includes("try") && !code.includes("catch") && code.includes("async")) {
      feedback.suggestions.push("Consider adding error handling for async operations");
      feedback.score -= 5;
    }

    // Ensure score doesn't go below 0
    feedback.score = Math.max(0, feedback.score);
    feedback.codeQuality.score = feedback.score;

    // Generate quality comments
    if (feedback.score >= 90) {
      feedback.codeQuality.comments = "Excellent code quality! Well-structured and readable.";
    } else if (feedback.score >= 70) {
      feedback.codeQuality.comments = "Good code quality with room for minor improvements.";
    } else if (feedback.score >= 50) {
      feedback.codeQuality.comments = "Code works but could benefit from refactoring and better practices.";
    } else {
      feedback.codeQuality.comments = "Code needs significant improvements in structure and best practices.";
    }

    return feedback;
  }

  /**
   * Extract function body (simplified)
   */
  extractFunctionBody(code, startIndex) {
    let braceCount = 0;
    let inFunction = false;
    let bodyStart = -1;

    for (let i = startIndex; i < code.length; i++) {
      if (code[i] === "{") {
        if (!inFunction) {
          inFunction = true;
          bodyStart = i + 1;
        }
        braceCount++;
      } else if (code[i] === "}") {
        braceCount--;
        if (braceCount === 0 && inFunction) {
          return code.substring(bodyStart, i);
        }
      }
    }
    return null;
  }

  /**
   * Find duplicate code patterns (simplified)
   */
  findDuplicatePatterns(code) {
    const lines = code.split("\n").map((line) => line.trim()).filter((line) => line.length > 10);
    const duplicates = [];
    const seen = new Map();

    lines.forEach((line, index) => {
      if (seen.has(line)) {
        duplicates.push({ line, indices: [seen.get(line), index] });
      } else {
        seen.set(line, index);
      }
    });

    return duplicates.filter((dup) => dup.indices.length > 1);
  }

  /**
   * Check code complexity
   */
  calculateComplexity(code) {
    let complexity = 1; // Base complexity

    // Count control flow statements
    const controlFlowKeywords = ["if", "else", "for", "while", "switch", "case", "catch"];
    controlFlowKeywords.forEach((keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, "g");
      const matches = code.match(regex);
      if (matches) {
        complexity += matches.length;
      }
    });

    // Count nested structures (simplified)
    const nestedMatches = code.match(/\{[^}]*\{/g);
    if (nestedMatches) {
      complexity += nestedMatches.length * 0.5;
    }

    return Math.round(complexity);
  }
}

export default new CodeAnalysis();

