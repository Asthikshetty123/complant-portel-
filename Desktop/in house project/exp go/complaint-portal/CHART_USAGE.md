# Chart Usage Guide

This document explains how to use charts in the Complaint Portal application.

## Installed Chart Libraries

The project uses the following chart libraries:
- `react-native-chart-kit` - Main charting library
- `react-native-svg` - Required dependency for charts

These libraries are already installed in the project.

## Available Chart Types

1. **PieChart** - For showing proportions and distributions
2. **BarChart** - For comparing values across categories
3. **LineChart** - For showing trends over time
4. **ProgressChart** - For showing completion progress
5. **ContributionGraph** - For showing contributions over time

## Basic Usage

### Importing Charts

```typescript
import { PieChart, BarChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
```

### Pie Chart Example

```typescript
const data = [
  {
    name: 'Category A',
    population: 30,
    color: '#F44336',
    legendFontColor: '#7F7F7F',
    legendFontSize: 12,
  },
  {
    name: 'Category B',
    population: 25,
    color: '#2196F3',
    legendFontColor: '#7F7F7F',
    legendFontSize: 12,
  },
];

<PieChart
  data={data}
  width={screenWidth - 40}
  height={220}
  chartConfig={chartConfig}
  accessor="population"
  backgroundColor="transparent"
  paddingLeft="15"
  absolute
/>
```

### Bar Chart Example

```typescript
const data = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr'],
  datasets: [
    {
      data: [20, 45, 28, 80],
    },
  ],
};

<BarChart
  data={data}
  width={screenWidth - 40}
  height={220}
  yAxisLabel=""
  yAxisSuffix=""
  chartConfig={chartConfig}
  style={styles.barChartStyle}
  fromZero
/>
```

## Chart Configuration

### Basic Chart Config

```typescript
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
};
```

## Best Practices

1. **Always include yAxisSuffix** - Even if empty, this property is required for BarChart
2. **Use appropriate colors** - Ensure good contrast and accessibility
3. **Handle empty data** - Show meaningful messages when no data is available
4. **Optimize for mobile** - Keep charts readable on small screens
5. **Use consistent styling** - Maintain visual consistency across the app

## Existing Implementation

The Analytics Dashboard (`screens/admin/AnalyticsDashboard.tsx`) already implements several charts:
- Complaint Status Distribution (Pie Chart)
- Complaints by Department (Bar Chart)
- Complaint Categories (Pie Chart)
- Average Resolution Time by Professor (Bar Chart)
- Monthly Complaints Trend (Bar Chart)

You can reference this implementation for best practices.