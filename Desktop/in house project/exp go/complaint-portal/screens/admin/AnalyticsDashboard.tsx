import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  ActivityIndicator,
  Button,
} from 'react-native-paper';
import { PieChart, BarChart } from 'react-native-chart-kit';
import { useAuth } from '../../contexts/MongoDBAuthContext';
import { mongoService, Complaint } from '../../services/MongoDBService';
import AIChartAssistant from '../../components/AIChartAssistant';

const screenWidth = Dimensions.get('window').width;

const AnalyticsDashboard: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { userProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [professors, setProfessors] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Chart data states
  const [statusData, setStatusData] = useState<any[]>([]);
  const [departmentData, setDepartmentData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [resolutionTimeData, setResolutionTimeData] = useState<any[]>([]);
  const [monthlyComplaintsData, setMonthlyComplaintsData] = useState<any[]>([]);

  const loadAnalyticsData = async () => {
    try {
      // Fetch complaints and professors in parallel
      const [allComplaints, allUsers] = await Promise.all([
        mongoService.getAllComplaints(),
        mongoService.getAllUsers()
      ]);

      setComplaints(allComplaints);
      setProfessors(allUsers.filter(user => user.role === 'professor'));

      // Process analytics data
      processStatusData(allComplaints);
      processDepartmentData(allComplaints);
      processCategoryData(allComplaints);
      processResolutionTimeData(allComplaints);
      processMonthlyComplaintsData(allComplaints);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Process complaint status data for pie chart
  const processStatusData = (complaints: Complaint[]) => {
    const statusCounts: Record<string, number> = {
      submitted: 0,
      pending: 0,
      in_progress: 0,
      solved: 0,
      rejected: 0
    };

    complaints.forEach(complaint => {
      statusCounts[complaint.status] = (statusCounts[complaint.status] || 0) + 1;
    });

    const data = Object.entries(statusCounts).map(([status, count], index) => {
      const colors = ['#2196F3', '#FF9800', '#9C27B0', '#4CAF50', '#F44336'];
      return {
        name: status.replace('_', ' ').toUpperCase(),
        population: count,
        color: colors[index % colors.length],
        legendFontColor: '#7F7F7F',
        legendFontSize: 12
      };
    });

    setStatusData(data);
  };

  // Process department data for bar chart
  const processDepartmentData = (complaints: Complaint[]) => {
    const departmentCounts: Record<string, number> = {};

    complaints.forEach(complaint => {
      const department = complaint.department || 'Unknown';
      departmentCounts[department] = (departmentCounts[department] || 0) + 1;
    });

    // Convert to chart data format
    const data = Object.entries(departmentCounts).map(([department, count]) => ({
      name: department.length > 10 ? department.substring(0, 10) + '...' : department,
      count: count,
      color: '#2196F3'
    }));

    setDepartmentData(data);
  };

  // Process category data for pie chart
  const processCategoryData = (complaints: Complaint[]) => {
    const categoryCounts: Record<string, number> = {
      Hostel: 0,
      Academics: 0,
      Finance: 0,
      Maintenance: 0,
      Other: 0
    };

    complaints.forEach(complaint => {
      const category = complaint.category || 'Other';
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    const data = Object.entries(categoryCounts).map(([category, count], index) => {
      const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFBE0B', '#9B5DE5'];
      return {
        name: category,
        population: count,
        color: colors[index % colors.length],
        legendFontColor: '#7F7F7F',
        legendFontSize: 12
      };
    });

    setCategoryData(data);
  };

  // Process resolution time data
  const processResolutionTimeData = (complaints: Complaint[]) => {
    // Group complaints by professor
    const professorResolutionTimes: Record<string, { total: number; count: number }> = {};

    complaints
      .filter(c => c.status === 'solved' && c.solvedByProfessorName)
      .forEach(complaint => {
        const professorName = complaint.solvedByProfessorName || 'Unknown Professor';
        const createdAt = new Date(complaint.createdAt);
        const updatedAt = new Date(complaint.updatedAt);
        const resolutionTime = (updatedAt.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24); // in days

        if (!professorResolutionTimes[professorName]) {
          professorResolutionTimes[professorName] = { total: 0, count: 0 };
        }

        professorResolutionTimes[professorName].total += resolutionTime;
        professorResolutionTimes[professorName].count += 1;
      });

    // Calculate average resolution time per professor
    const data = Object.entries(professorResolutionTimes)
      .map(([professor, stats]) => ({
        name: professor.length > 10 ? professor.substring(0, 10) + '...' : professor,
        avgTime: stats.count > 0 ? stats.total / stats.count : 0,
        color: '#4CAF50'
      }))
      .sort((a, b) => b.avgTime - a.avgTime)
      .slice(0, 10); // Top 10 professors

    setResolutionTimeData(data);
  };

  // Process monthly complaints data
  const processMonthlyComplaintsData = (complaints: Complaint[]) => {
    const monthlyCounts: Record<string, number> = {};

    complaints.forEach(complaint => {
      const date = new Date(complaint.createdAt);
      const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      monthlyCounts[monthYear] = (monthlyCounts[monthYear] || 0) + 1;
    });

    // Convert to chart data format (last 6 months)
    const data = Object.entries(monthlyCounts)
      .map(([month, count]) => ({
        name: month,
        count: count,
        color: '#FF9800'
      }))
      .slice(-6); // Last 6 months

    setMonthlyComplaintsData(data);
  };

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAnalyticsData();
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#ffa726'
    }
  };

  const handleAnalysisResult = (analysis: any) => {
    console.log('AI Analysis Result:', analysis);
    // You can use this callback to update other parts of your UI
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading analytics data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Analytics Dashboard</Title>
        <Text style={styles.subtitleText}>
          Welcome, {userProfile?.fullName}
        </Text>
      </View>

      {/* AI Chart Assistant */}
      <AIChartAssistant 
        data={complaints} 
        fieldName="category"
        onDataAnalysis={handleAnalysisResult}
      />

      {/* Complaint Status Distribution */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Complaint Status Distribution</Title>
          {statusData.length > 0 ? (
            <PieChart
              data={statusData}
              width={screenWidth - 40}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          ) : (
            <Text style={styles.noDataText}>No data available</Text>
          )}
        </Card.Content>
      </Card>

      {/* Complaints by Department */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Complaints by Department</Title>
          {departmentData.length > 0 ? (
            <BarChart
              data={{
                labels: departmentData.map(d => d.name),
                datasets: [{
                  data: departmentData.map(d => d.count)
                }]
              }}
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
          ) : (
            <Text style={styles.noDataText}>No data available</Text>
          )}
        </Card.Content>
      </Card>

      {/* Complaint Categories */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Complaint Categories</Title>
          {categoryData.length > 0 ? (
            <PieChart
              data={categoryData}
              width={screenWidth - 40}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          ) : (
            <Text style={styles.noDataText}>No data available</Text>
          )}
        </Card.Content>
      </Card>

      {/* Average Resolution Time by Professor */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Average Resolution Time by Professor</Title>
          <Text style={styles.chartSubtitle}>(Top 10 Professors, in days)</Text>
          {resolutionTimeData.length > 0 ? (
            <BarChart
              data={{
                labels: resolutionTimeData.map(d => d.name),
                datasets: [{
                  data: resolutionTimeData.map(d => d.avgTime)
                }]
              }}
              width={screenWidth - 40}
              height={220}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={{
                ...chartConfig,
                backgroundGradientFrom: '#f5f5f5',
                backgroundGradientTo: '#f5f5f5',
                decimalPlaces: 1,
              }}
              style={styles.barChartStyle}
              fromZero
            />
          ) : (
            <Text style={styles.noDataText}>No data available</Text>
          )}
        </Card.Content>
      </Card>

      {/* Monthly Complaints Trend */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Monthly Complaints Trend</Title>
          {monthlyComplaintsData.length > 0 ? (
            <BarChart
              data={{
                labels: monthlyComplaintsData.map(d => d.name),
                datasets: [{
                  data: monthlyComplaintsData.map(d => d.count)
                }]
              }}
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
          ) : (
            <Text style={styles.noDataText}>No data available</Text>
          )}
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={onRefresh}
          loading={refreshing}
          style={styles.refreshButton}
        >
          Refresh Data
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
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
  subtitleText: {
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
  chartSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  barChartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataText: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  buttonContainer: {
    padding: 16,
    alignItems: 'center',
  },
  refreshButton: {
    backgroundColor: '#d32f2f',
    width: '50%',
  },
});

export default AnalyticsDashboard;