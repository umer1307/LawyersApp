import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { LineChart, PieChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const PerformanceAnalyticsScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState('weekly');
  const [analyticsData, setAnalyticsData] = useState({
    totalCases: 0,
    avgResolutionTime: 0,
    totalBillableHours: 0,
    clientSatisfaction: 0,
    caseData: [],
  });

  useEffect(() => {
    fetchAnalyticsData(selectedFilter);
  }, [selectedFilter]);

  const fetchAnalyticsData = (filter) => {
    let data = {};
    switch (filter) {
      case 'weekly':
        data = {
          totalCases: 50,
          avgResolutionTime: 12,
          totalBillableHours: 200,
          clientSatisfaction: 90,
          caseData: [
            { type: 'Civil', count: 10 },
            { type: 'Criminal', count: 15 },
            { type: 'Family', count: 10 },
            { type: 'Corporate', count: 15 },
          ],
        };
        break;
      case 'monthly':
        data = {
          totalCases: 150,
          avgResolutionTime: 20,
          totalBillableHours: 350,
          clientSatisfaction: 80,
          caseData: [
            { type: 'Civil', count: 30 },
            { type: 'Criminal', count: 50 },
            { type: 'Family', count: 40 },
            { type: 'Corporate', count: 30 },
          ],
        };
        break;
      case 'yearly':
        data = {
          totalCases: 600,
          avgResolutionTime: 18,
          totalBillableHours: 1200,
          clientSatisfaction: 85,
          caseData: [
            { type: 'Civil', count: 150 },
            { type: 'Criminal', count: 200 },
            { type: 'Family', count: 150 },
            { type: 'Corporate', count: 100 },
          ],
        };
        break;
      default:
        break;
    }
    setAnalyticsData(data);
  };

  const renderFilters = () => {
    const filters = ['Weekly', 'Monthly', 'Yearly'];
    return filters.map((filter, index) => (
      <TouchableOpacity
        key={index}
        style={[styles.filterButton, selectedFilter === filter.toLowerCase() && styles.selectedFilter]}
        onPress={() => setSelectedFilter(filter.toLowerCase())}
      >
        <Text style={styles.filterButtonText}>{filter}</Text>
      </TouchableOpacity>
    ));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Performance Analytics</Text>
      </View>
      <View style={styles.filters}>
        {renderFilters()}
      </View>
      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Total Cases</Text>
          <Text style={styles.summaryValue}>{analyticsData.totalCases}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Avg. Resolution Time</Text>
          <Text style={styles.summaryValue}>{analyticsData.avgResolutionTime} days</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Total Billable Hours</Text>
          <Text style={styles.summaryValue}>{analyticsData.totalBillableHours} hrs</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Client Satisfaction</Text>
          <Text style={styles.summaryValue}>{analyticsData.clientSatisfaction}%</Text>
        </View>
      </View>
      <View style={styles.charts}>
        <Text style={styles.chartTitle}>Case Distribution</Text>
        <PieChart
          data={analyticsData.caseData}
          width={350}
          height={200}
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="count"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
        <Text style={styles.chartTitle}>Cases Over Time</Text>
        <LineChart
          data={{
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{ data: [20, 45, 28, 80, 99, 43, 66 ]}],
          }}
          width={350}
          height={200}
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          bezier
        />
      </View>
      <TouchableOpacity style={styles.exportButton}>
        <Ionicons name="download-outline" size={24} color="white" />
        <Text style={styles.exportButtonText}>Export Analytics</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    marginBottom: 20,
    marginTop: '10%',
  },
  headerText: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-around',
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#ddd',
    borderRadius: 10,
  },
  selectedFilter: {
    backgroundColor: '#ff6347',

  },
  filterButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    
  },
  summaryItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 18,
  },
  charts: {
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  exportButton: {
    backgroundColor: '#ff6347',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
  },
  exportButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
});

export default PerformanceAnalyticsScreen;


