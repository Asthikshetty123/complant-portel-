import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Button,
} from 'react-native-paper';
import { BarChart, PieChart } from 'react-native-chart-kit';
import AIChartAssistant from '../components/AIChartAssistant';

const screenWidth = Dimensions.get('window').width;

const ChartExampleScreen: React.FC = () => {
  // Sample data for demonstration
  const [pieData] = useState([
    {
      name: 'Red',
      population: 30,
      color: '#F44336',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Blue',
      population: 25,
      color: '#2196F3',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Green',
      population: 20,
      color: '#4CAF50',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Yellow',
      population: 15,
      color: '#FFEB3B',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Purple',
      population: 10,
      color: '#9C27B0',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ]);

  const [barData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [20, 45, 28, 80, 99, 43],
      },
    ],
  });

  const [sampleComplaintData] = useState([
    { id: 1, category: 'Hostel', status: 'solved', priority: 'High', createdAt: '2023-01-15' },
    { id: 2, category: 'Academics', status: 'pending', priority: 'Medium', createdAt: '2023-01-16' },
    { id: 3, category: 'Finance', status: 'solved', priority: 'Low', createdAt: '2023-01-17' },
    { id: 4, category: 'Maintenance', status: 'in_progress', priority: 'High', createdAt: '2023-01-18' },
    { id: 5, category: 'Hostel', status: 'submitted', priority: 'Medium', createdAt: '2023-01-19' },
    { id: 6, category: 'Academics', status: 'solved', priority: 'Low', createdAt: '2023-01-20' },
    { id: 7, category: 'Finance', status: 'rejected', priority: 'High', createdAt: '2023-01-21' },
    { id: 8, category: 'Maintenance', status: 'pending', priority: 'Medium', createdAt: '2023-01-22' },
    { id: 9, category: 'Hostel', status: 'solved', priority: 'Low', createdAt: '2023-01-23' },
    { id: 10, category: 'Academics', status: 'in_progress', priority: 'High', createdAt: '2023-01-24' },
  ]);

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#ffa726',
    },
  };

  const handleAnalysisResult = (analysis: any) => {
    console.log('AI Analysis Result:', analysis);
    // You can use this callback to update other parts of your UI
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Chart Examples</Title>
        <Text style={styles.subtitle}>Demonstration of chart components</Text>
      </View>

      {/* AI Chart Assistant */}
      <AIChartAssistant 
        data={sampleComplaintData} 
        fieldName="category"
        onDataAnalysis={handleAnalysisResult}
      />

      {/* Pie Chart Example */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Pie Chart Example</Title>
          <PieChart
            data={pieData}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
          />
        </Card.Content>
      </Card>

      {/* Bar Chart Example */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Bar Chart Example</Title>
          <BarChart
            data={barData}
            width={screenWidth - 40}
            height={220}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              ...chartConfig,
              backgroundGradientFrom: '#f5f5f5',
              backgroundGradientTo: '#f5f5f5',
            }}
            style={styles.barChartStyle}
            fromZero
          />
        </Card.Content>
      </Card>

      {/* Usage Instructions */}
      <Card style={styles.infoCard}>
        <Card.Content>
          <Title style={styles.infoTitle}>How to Use Charts</Title>
          <Text style={styles.infoText}>
            1. Import chart components from 'react-native-chart-kit'
          </Text>
          <Text style={styles.infoText}>
            2. Prepare your data in the required format
          </Text>
          <Text style={styles.infoText}>
            3. Configure chart appearance with chartConfig
          </Text>
          <Text style={styles.infoText}>
            4. Render the chart component with your data
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#d32f2f',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'white',
    fontSize: 16,
    marginTop: 5,
  },
  chartCard: {
    margin: 16,
    elevation: 4,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  barChartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },
  infoCard: {
    margin: 16,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
});

export default ChartExampleScreen;