/**
 * Complaint Categorization Service
 * Uses simple keyword-based classification to categorize complaints
 * and determine priority based on content analysis
 */

// Define department categories and their keywords
const DEPARTMENT_KEYWORDS = {
  'Hostel': [
    'hostel', 'room', 'mess', 'food', 'warden', 'accommodation', 
    'bed', 'bathroom', 'water', 'electricity', 'cleaning', 
    'noise', 'neighbors', 'security', 'gate', 'entry', 'exit'
  ],
  'Academics': [
    'course', 'subject', 'faculty', 'professor', 'lecture', 
    'exam', 'assignment', 'grade', 'syllabus', 'curriculum',
    'class', 'tutorial', 'lab', 'practical', 'assessment',
    'academic', 'study', 'research', 'scholarship'
  ],
  'Finance': [
    'fee', 'payment', 'refund', 'scholarship', 'loan', 'funds',
    'account', 'billing', 'invoice', 'receipt', 'transaction',
    'financial', 'cost', 'expense', 'budget', 'installment'
  ],
  'Maintenance': [
    'repair', 'broken', 'damaged', 'fix', 'maintenance', 
    'infrastructure', 'building', 'construction', 'plumbing',
    'electrical', 'internet', 'wifi', 'network', 'furniture',
    'equipment', 'vehicle', 'transport'
  ]
};

// Define priority keywords
const PRIORITY_KEYWORDS = {
  'High': [
    'urgent', 'emergency', 'immediately', 'critical', 'serious',
    'danger', 'safety', 'health', 'violence', 'harassment',
    'discrimination', 'immediate', 'asap', 'now', 'today'
  ],
  'Low': [
    'minor', 'small', 'suggestion', 'improvement', 'enhancement',
    'better', 'nice to have', 'optional', 'whenever', 'later'
  ]
};

class ComplaintCategorizationService {
  /**
   * Categorize a complaint based on its content
   * @param {string} topic - The topic of the complaint
   * @param {string} description - The detailed description of the complaint
   * @returns {string} The categorized department
   */
  static categorizeComplaint(topic, description) {
    const text = `${topic} ${description}`.toLowerCase();
    
    // Count matches for each department
    const scores = {};
    
    for (const [department, keywords] of Object.entries(DEPARTMENT_KEYWORDS)) {
      scores[department] = keywords.filter(keyword => text.includes(keyword)).length;
    }
    
    // Find department with highest score
    let bestDepartment = 'Other';
    let highestScore = 0;
    
    for (const [department, score] of Object.entries(scores)) {
      if (score > highestScore) {
        highestScore = score;
        bestDepartment = department;
      }
    }
    
    // If no keywords matched, return 'Other'
    return highestScore > 0 ? bestDepartment : 'Other';
  }

  /**
   * Determine the priority of a complaint based on its content
   * @param {string} topic - The topic of the complaint
   * @param {string} description - The detailed description of the complaint
   * @returns {string} The priority level (Low, Medium, High)
   */
  static determinePriority(topic, description) {
    const text = `${topic} ${description}`.toLowerCase();
    
    // Check for high priority keywords
    const highPriorityMatches = PRIORITY_KEYWORDS.High.filter(keyword => text.includes(keyword)).length;
    if (highPriorityMatches > 0) {
      return 'High';
    }
    
    // Check for low priority keywords
    const lowPriorityMatches = PRIORITY_KEYWORDS.Low.filter(keyword => text.includes(keyword)).length;
    if (lowPriorityMatches > 0) {
      return 'Low';
    }
    
    // Default to medium priority
    return 'Medium';
  }

  /**
   * Analyze a complaint and return both category and priority
   * @param {string} topic - The topic of the complaint
   * @param {string} description - The detailed description of the complaint
   * @returns {Object} Object containing category and priority
   */
  static analyzeComplaint(topic, description) {
    const category = this.categorizeComplaint(topic, description);
    const priority = this.determinePriority(topic, description);
    
    return { category, priority };
  }
}

module.exports = { ComplaintCategorizationService };