import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  TextInput,
  Chip,
  Divider,
} from 'react-native-paper';
import { AIChartAssistantService } from '../services/AIChartAssistantService';

interface AIChartAssistantProps {
  data: any[];
  fieldName: string;
  onDataAnalysis?: (analysis: any) => void;
}

const AIChartAssistant: React.FC<AIChartAssistantProps> = ({ 
  data, 
  fieldName,
  onDataAnalysis 
}) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const analyzeData = async () => {
    setLoading(true);
    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const recommendations = AIChartAssistantService.generateChartRecommendations(data, fieldName);
      const trends = AIChartAssistantService.analyzeTrends(data, fieldName);
      const insights = AIChartAssistantService.generateInsights(data, fieldName);
      
      const result = {
        recommendations,
        trends,
        insights
      };
      
      setAnalysis(result);
      onDataAnalysis?.(result);
    } catch (error: any) {
      Alert.alert('Analysis Error', error.message || 'Failed to analyze data');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomAnalysis = () => {
    if (!customPrompt.trim()) {
      Alert.alert('Input Required', 'Please enter your analysis question');
      return;
    }
    
    Alert.alert(
      'AI Assistant', 
      `I can help you analyze your chart data. Based on your data, here's what I can tell you:\n\n` +
      `• Recommended chart type: ${analysis?.recommendations?.recommendedChartType || 'bar'}\n` +
      `• Data trend: ${analysis?.trends?.trend || 'unknown'}\n` +
      `• Key insights: ${analysis?.insights?.slice(0, 2).join(', ') || 'none available'}\n\n` +
      `Your question: "${customPrompt}"\n\n` +
      `For more specific analysis, please provide more details about what you're looking for.`,
      [{ text: 'OK' }]
    );
  };

  return (
    <Card style={styles.container}>
      <Card.Content>
        <Text style={styles.title}>AI Chart Assistant</Text>
        <Text style={styles.subtitle}>Get intelligent insights for your data visualization</Text>
        
        <Button
          mode="contained"
          onPress={analyzeData}
          loading={loading}
          disabled={loading}
          style={styles.analyzeButton}
        >
          {loading ? 'Analyzing...' : 'Analyze Data'}
        </Button>
        
        {analysis && (
          <View style={styles.analysisContainer}>
            <Divider style={styles.divider} />
            
            {/* Recommendations */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Chart Recommendations</Text>
              <Chip 
                style={styles.chip}
                textStyle={styles.chipText}
              >
                {analysis.recommendations.recommendedChartType.toUpperCase()}
              </Chip>
              <Text style={styles.reason}>
                {analysis.recommendations.reason}
              </Text>
              {analysis.recommendations.suggestions.map((suggestion: string, index: number) => (
                <Text key={index} style={styles.suggestion}>• {suggestion}</Text>
              ))}
            </View>
            
            <Divider style={styles.divider} />
            
            {/* Trends */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Data Trends</Text>
              <Chip 
                style={[
                  styles.chip, 
                  analysis.trends.trend === 'increasing' ? styles.increasingChip :
                  analysis.trends.trend === 'decreasing' ? styles.decreasingChip :
                  styles.stableChip
                ]}
                textStyle={styles.chipText}
              >
                {analysis.trends.trend.toUpperCase()}
              </Chip>
              <Text style={styles.trendStrength}>
                Strength: {(analysis.trends.strength * 100).toFixed(1)}%
              </Text>
              <Text style={styles.description}>
                {analysis.trends.description}
              </Text>
            </View>
            
            <Divider style={styles.divider} />
            
            {/* Insights */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Key Insights</Text>
              {analysis.insights.slice(0, 5).map((insight: string, index: number) => (
                <Text key={index} style={styles.insight}>• {insight}</Text>
              ))}
            </View>
            
            <Divider style={styles.divider} />
            
            {/* Custom Analysis */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ask AI Assistant</Text>
              <TextInput
                label="What would you like to know about your data?"
                value={customPrompt}
                onChangeText={setCustomPrompt}
                multiline
                numberOfLines={2}
                style={styles.textInput}
              />
              <Button
                mode="outlined"
                onPress={handleCustomAnalysis}
                style={styles.askButton}
              >
                Ask AI
              </Button>
            </View>
          </View>
        )}
        
        {!analysis && !loading && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Click "Analyze Data" to get AI-powered insights for your chart
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  analyzeButton: {
    backgroundColor: '#d32f2f',
    marginVertical: 8,
  },
  analysisContainer: {
    marginTop: 16,
  },
  divider: {
    marginVertical: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: '#2196F3',
    marginBottom: 8,
  },
  increasingChip: {
    backgroundColor: '#4CAF50',
  },
  decreasingChip: {
    backgroundColor: '#F44336',
  },
  stableChip: {
    backgroundColor: '#FF9800',
  },
  chipText: {
    color: 'white',
  },
  reason: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  suggestion: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  trendStrength: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
  },
  insight: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  textInput: {
    marginBottom: 8,
  },
  askButton: {
    marginTop: 8,
  },
  placeholder: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default AIChartAssistant;