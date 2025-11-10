# AI Chart Assistant

The AI Chart Assistant provides intelligent insights and recommendations for data visualization in the Complaint Portal application.

## Features

1. **Chart Type Recommendations** - Suggests the most appropriate chart type based on data characteristics
2. **Trend Analysis** - Identifies patterns and trends in your data
3. **Data Insights** - Provides key statistics and observations about your data
4. **Custom Queries** - Allows users to ask specific questions about their data

## How It Works

The AI Chart Assistant analyzes your data and provides:

### Chart Recommendations
- Evaluates data distribution and characteristics
- Recommends pie, bar, or line charts based on data patterns
- Provides reasoning for each recommendation

### Trend Analysis
- Detects increasing, decreasing, or stable trends
- Calculates trend strength as a percentage
- Identifies time series patterns when applicable

### Data Insights
- Counts total data points and unique categories
- Identifies most and least common values
- Calculates averages and ranges for numerical data

## Usage

### Basic Implementation
```typescript
import AIChartAssistant from '../components/AIChartAssistant';

<AIChartAssistant 
  data={yourDataArray} 
  fieldName="fieldToAnalyze"
  onDataAnalysis={(analysis) => console.log(analysis)}
/>
```

### Props
- `data` - Array of data objects to analyze
- `fieldName` - The specific field to analyze within the data
- `onDataAnalysis` - Callback function to receive analysis results

## Example Analysis Output

```javascript
{
  recommendations: {
    recommendedChartType: "bar",
    reason: "Categorical data",
    suggestions: [
      "Use bar chart to compare categories",
      "Consider grouping categories for better visualization"
    ]
  },
  trends: {
    trend: "stable",
    strength: 0.05,
    description: "Data shows stable trend with moderate strength"
  },
  insights: [
    "Total data points: 50",
    "Unique categories: 5",
    "Most common value: Hostel (15 occurrences)",
    "Average value: 42.5"
  ]
}
```

## Integration Points

The AI Chart Assistant has been integrated into:
1. **Chart Example Screen** - For demonstration purposes
2. **Analytics Dashboard** - To provide insights on complaint data

## Extending the Assistant

To add new analysis capabilities:
1. Extend the `AIChartAssistantService` with new methods
2. Update the `AIChartAssistant` component UI to display new insights
3. Add new analysis types to the recommendation engine