// AI Chart Assistant Service
// This service provides AI-powered assistance for chart generation and analysis

export class AIChartAssistantService {
  // Generate chart recommendations based on data patterns
  static generateChartRecommendations(data: any[], fieldName: string) {
    if (!data || data.length === 0) {
      return {
        recommendedChartType: 'none',
        reason: 'No data available',
        suggestions: []
      };
    }

    // Analyze data distribution
    const uniqueValues = [...new Set(data.map(item => item[fieldName]))];
    const hasTimeSeries = this.hasTimeSeriesData(data, fieldName);
    const isCategorical = uniqueValues.length < data.length * 0.5;
    const isNumerical = this.isNumericalData(data, fieldName);
    
    let recommendedChartType = 'bar';
    let reason = 'Default recommendation';
    const suggestions = [];
    
    if (hasTimeSeries) {
      recommendedChartType = 'line';
      reason = 'Data contains time series information';
      suggestions.push('Use line chart to show trends over time');
    } else if (uniqueValues.length <= 5 && isCategorical) {
      recommendedChartType = 'pie';
      reason = 'Small number of categories';
      suggestions.push('Use pie chart to show proportions');
    } else if (isNumerical && data.length > 20) {
      recommendedChartType = 'bar';
      reason = 'Numerical data with sufficient samples';
      suggestions.push('Use bar chart to compare values');
    } else if (isCategorical) {
      recommendedChartType = 'bar';
      reason = 'Categorical data';
      suggestions.push('Use bar chart to compare categories');
    }
    
    // Add additional suggestions based on data characteristics
    if (data.length > 50) {
      suggestions.push('Consider data sampling for better performance');
    }
    
    if (uniqueValues.length > 10) {
      suggestions.push('Consider grouping categories for better visualization');
    }
    
    return {
      recommendedChartType,
      reason,
      suggestions
    };
  }
  
  // Analyze data trends
  static analyzeTrends(data: any[], fieldName: string) {
    if (!data || data.length === 0) {
      return {
        trend: 'unknown',
        strength: 0,
        description: 'No data available for trend analysis'
      };
    }
    
    // Sort data if it has date fields
    const sortedData = this.hasTimeSeriesData(data, fieldName) 
      ? [...data].sort((a, b) => new Date(a.createdAt || a.date || 0).getTime() - new Date(b.createdAt || b.date || 0).getTime())
      : data;
    
    // Calculate basic statistics
    const values = sortedData.map(item => {
      const value = item[fieldName];
      return typeof value === 'number' ? value : parseFloat(value) || 0;
    }).filter(val => !isNaN(val));
    
    if (values.length === 0) {
      return {
        trend: 'unknown',
        strength: 0,
        description: 'No numerical data available for trend analysis'
      };
    }
    
    // Simple trend detection
    const firstHalf = values.slice(0, Math.floor(values.length / 2));
    const secondHalf = values.slice(Math.floor(values.length / 2));
    
    const firstAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    
    const trend = secondAvg > firstAvg ? 'increasing' : secondAvg < firstAvg ? 'decreasing' : 'stable';
    const strength = Math.abs(secondAvg - firstAvg) / ((firstAvg + secondAvg) / 2);
    
    return {
      trend,
      strength: Math.min(1, strength), // Normalize to 0-1
      description: `Data shows ${trend} trend with ${strength > 0.1 ? 'strong' : 'moderate'} strength`
    };
  }
  
  // Generate insights from chart data
  static generateInsights(data: any[], fieldName: string) {
    if (!data || data.length === 0) {
      return ['No data available for insights'];
    }
    
    const insights = [];
    const values = data.map(item => item[fieldName]);
    const uniqueValues = [...new Set(values)];
    
    // Basic insights
    insights.push(`Total data points: ${data.length}`);
    insights.push(`Unique categories: ${uniqueValues.length}`);
    
    // Value distribution insights
    if (uniqueValues.length < data.length * 0.5) {
      const valueCounts: Record<string, number> = {};
      values.forEach(value => {
        valueCounts[value] = (valueCounts[value] || 0) + 1;
      });
      
      const sortedCounts = Object.entries(valueCounts).sort((a, b) => b[1] - a[1]);
      const topCategory = sortedCounts[0];
      const bottomCategory = sortedCounts[sortedCounts.length - 1];
      
      insights.push(`Most common value: ${topCategory[0]} (${topCategory[1]} occurrences)`);
      insights.push(`Least common value: ${bottomCategory[0]} (${bottomCategory[1]} occurrences)`);
    }
    
    // Numerical insights
    if (this.isNumericalData(data, fieldName)) {
      const numValues = values.map(v => parseFloat(v)).filter(v => !isNaN(v));
      if (numValues.length > 0) {
        const sum = numValues.reduce((a, b) => a + b, 0);
        const avg = sum / numValues.length;
        const min = Math.min(...numValues);
        const max = Math.max(...numValues);
        
        insights.push(`Average value: ${avg.toFixed(2)}`);
        insights.push(`Value range: ${min} to ${max}`);
      }
    }
    
    return insights;
  }
  
  // Private helper methods
  private static hasTimeSeriesData(data: any[], fieldName: string): boolean {
    return data.some(item => 
      item.createdAt || item.date || item.timestamp || 
      (typeof item[fieldName] === 'string' && !isNaN(Date.parse(item[fieldName])))
    );
  }
  
  private static isNumericalData(data: any[], fieldName: string): boolean {
    return data.some(item => {
      const value = item[fieldName];
      return typeof value === 'number' || (typeof value === 'string' && !isNaN(parseFloat(value)));
    });
  }
}

export default AIChartAssistantService;