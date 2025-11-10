import React from 'react';
import { View, Dimensions } from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

// Test data for charts
const testData = {
  pieData: [
    { name: 'A', population: 30, color: '#F44336', legendFontColor: '#7F7F7F', legendFontSize: 12 },
    { name: 'B', population: 25, color: '#2196F3', legendFontColor: '#7F7F7F', legendFontSize: 12 },
    { name: 'C', population: 20, color: '#4CAF50', legendFontColor: '#7F7F7F', legendFontSize: 12 },
    { name: 'D', population: 15, color: '#FFEB3B', legendFontColor: '#7F7F7F', legendFontSize: 12 },
    { name: 'E', population: 10, color: '#9C27B0', legendFontColor: '#7F7F7F', legendFontSize: 12 },
  ],
  barData: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [{ data: [20, 45, 28, 80] }],
  },
};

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

const ChartTestComponent: React.FC = () => {
  return (
    <View>
      {/* Pie Chart Test */}
      <PieChart
        data={testData.pieData}
        width={screenWidth - 20}
        height={200}
        chartConfig={chartConfig}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
      
      {/* Bar Chart Test */}
      <BarChart
        data={testData.barData}
        width={screenWidth - 20}
        height={200}
        yAxisLabel=""
        yAxisSuffix=""
        chartConfig={{
          ...chartConfig,
          backgroundGradientFrom: '#f5f5f5',
          backgroundGradientTo: '#f5f5f5',
        }}
        style={{ marginVertical: 8, borderRadius: 16 }}
        fromZero
      />
    </View>
  );
};

export default ChartTestComponent;