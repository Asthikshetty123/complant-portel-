import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
  ScrollView,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  Chip,
  ActivityIndicator,
  ProgressBar,
  Modal,
  Snackbar,
} from 'react-native-paper';
import { useAuth } from '../../contexts/MongoDBAuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { mongoService, Complaint } from '../../services/MongoDBService';

const StudentDashboard: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { userProfile } = useAuth();
  const { notifications, markAsRead } = useNotifications();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [weeklyComplaintCount, setWeeklyComplaintCount] = useState(0);
  const [scheduledMeeting, setScheduledMeeting] = useState<Complaint | null>(null);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [visibleSnackbar, setVisibleSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const MAX_WEEKLY_COMPLAINTS = 10;

  const loadComplaints = useCallback(async () => {
    if (!userProfile) return;

    try {
      // Show loading indicator only for initial load
      const showLoading = complaints.length === 0;
      if (showLoading) {
        setLoading(true);
      }

      // Use Promise.all to fetch complaints and count in parallel
      const [studentComplaints, count] = await Promise.all([
        mongoService.getComplaintsByStudent(userProfile.id),
        mongoService.getWeeklyComplaintCount(userProfile.id)
      ]);
      
      setComplaints(studentComplaints);
      setWeeklyComplaintCount(count);
      
      // Check for scheduled meetings only when data changes significantly
      if (studentComplaints.length > 0 && complaints.length !== studentComplaints.length) {
        const meetingRequest = studentComplaints.find(complaint => 
          complaint.topic?.startsWith('[MEETING REQUEST]') && 
          complaint.replies?.some(reply => reply.message?.includes('MEETING SCHEDULED'))
        );
        
        if (meetingRequest) {
          setScheduledMeeting(meetingRequest);
          setShowMeetingModal(true);
        }
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to load complaints');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [userProfile, complaints.length]);

  // Show snackbar when there are new notifications
  useEffect(() => {
    if (notifications.length > 0 && !notifications[0].read) {
      setSnackbarMessage(notifications[0].message);
      setVisibleSnackbar(true);
      // Mark the notification as read after showing it
      markAsRead(notifications[0].id);
    }
  }, [notifications, markAsRead]);

  useEffect(() => {
    loadComplaints();
    
    // Set up interval to periodically refresh complaints
    // Increased from 30 seconds to 300 seconds (5 minutes) to reduce API calls and improve performance
    // Further increased to 600 seconds (10 minutes) for even better performance
    const interval = setInterval(() => {
      if (!loading && !refreshing) {
        loadComplaints();
      }
    }, 600000); // Refresh every 10 minutes instead of 5 minutes for better performance
    
    return () => clearInterval(interval);
  }, [loadComplaints, loading, refreshing]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadComplaints();
  }, [loadComplaints]);

  const onDismissSnackBar = () => setVisibleSnackbar(false);

  const getStatusColor = useCallback((status: string) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return '#2196f3';
      case 'pending':
        return '#ff9800';
      case 'in progress':
        return '#9c27b0';
      case 'solved':
        return '#4caf50';
      case 'rejected':
        return '#f44336';
      default:
        return '#666';
    }
  }, []);

  const renderComplaint = useCallback(({ item }: { item: Complaint }) => {
    // Add safety checks for all item properties
    const topic = item.topic && typeof item.topic === 'string' ? item.topic : 'Untitled Complaint';
    const description = item.description && typeof item.description === 'string' ? item.description : 'No description';
    const course = item.course && typeof item.course === 'string' ? item.course : 'Unknown Course';
    const status = item.status && typeof item.status === 'string' ? item.status : 'submitted';
    const assignedProfessorName = item.assignedProfessorName && typeof item.assignedProfessorName === 'string' ? item.assignedProfessorName : '';
    const createdAt = item.createdAt ? new Date(item.createdAt) : new Date();
    
    return (
      <Card style={styles.complaintCard} onPress={() => navigation.navigate('ComplaintDetails', { complaint: item })}>
        <Card.Content>
          <View style={styles.complaintHeader}>
            <Title style={styles.complaintTitle}>{topic}</Title>
            <Chip 
              style={[styles.statusChip, { backgroundColor: getStatusColor(status) }]}
              textStyle={styles.statusText}
            >
              {status.replace('_', ' ').toUpperCase()}
            </Chip>
          </View>
          <Paragraph style={styles.complaintDescription} numberOfLines={2}>
            {description}
          </Paragraph>
          <View style={styles.complaintMeta}>
            <Text style={styles.metaText}>Course: {course}</Text>
            <Text style={styles.metaText}>
              {createdAt.toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.complaintTags}>
            <Chip style={styles.categoryChip}>
              {item.category || 'Other'}
            </Chip>
            <Chip 
              style={[styles.priorityChip, 
                item.priority === 'High' ? styles.highPriority : 
                item.priority === 'Medium' ? styles.mediumPriority : 
                styles.lowPriority]}
            >
              {item.priority || 'Medium'}
            </Chip>
          </View>
          {assignedProfessorName && (
            <Text style={styles.assignedText}>
              Assigned to: {assignedProfessorName}
            </Text>
          )}
        </Card.Content>
      </Card>
    );
  }, [navigation, getStatusColor]);

  // Memoize the welcome message to prevent unnecessary re-renders
  const welcomeMessage = useMemo(() => {
    return userProfile?.fullName ? `Welcome, ${userProfile.fullName}` : 'Welcome';
  }, [userProfile?.fullName]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading complaints...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Snackbar for real-time notifications */}
      <Snackbar
        visible={visibleSnackbar}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Dismiss',
          onPress: onDismissSnackBar,
        }}>
        {snackbarMessage}
      </Snackbar>

      {/* Meeting Scheduled Modal */}
      <Modal visible={showMeetingModal} onDismiss={() => setShowMeetingModal(false)}>
        <Card style={styles.modalCard}>
          <Card.Content>
            <Title>Meeting Scheduled</Title>
            {scheduledMeeting && (
              <>
                <Paragraph>
                  A meeting has been scheduled regarding your complaint: "{scheduledMeeting.topic}"
                </Paragraph>
                <Paragraph style={styles.modalText}>
                  Please check your email for meeting details.
                </Paragraph>
              </>
            )}
            <Button 
              mode="contained" 
              onPress={() => setShowMeetingModal(false)}
              style={styles.modalButton}
            >
              OK
            </Button>
          </Card.Content>
        </Card>
      </Modal>

      <ScrollView 
        style={styles.scrollContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Title style={styles.headerTitle}>{welcomeMessage}</Title>
          <ProgressBar 
            progress={weeklyComplaintCount / MAX_WEEKLY_COMPLAINTS} 
            color={weeklyComplaintCount >= MAX_WEEKLY_COMPLAINTS ? '#f44336' : 
                   weeklyComplaintCount >= MAX_WEEKLY_COMPLAINTS - 3 ? '#ff9800' : '#4caf50'}
            style={styles.progressBar}
          />
          <Text style={styles.progressText}>
            Weekly Complaints: {weeklyComplaintCount}/{MAX_WEEKLY_COMPLAINTS}
          </Text>
          {/* Warning message when approaching limit */}
          {weeklyComplaintCount >= MAX_WEEKLY_COMPLAINTS - 3 && weeklyComplaintCount < MAX_WEEKLY_COMPLAINTS && (
            <Text style={styles.warningText}>
              Warning: You have only {MAX_WEEKLY_COMPLAINTS - weeklyComplaintCount} complaint{MAX_WEEKLY_COMPLAINTS - weeklyComplaintCount === 1 ? '' : 's'} left this week!
            </Text>
          )}
          {weeklyComplaintCount >= MAX_WEEKLY_COMPLAINTS && (
            <Text style={styles.limitReachedText}>
              You've reached your weekly limit. Please schedule a meeting with an admin for additional complaints.
            </Text>
          )}
        </View>

        {/* Complaints List */}
        {complaints.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Title style={styles.emptyTitle}>No complaints yet</Title>
              <Paragraph style={styles.emptyText}>
                You haven't submitted any complaints. Tap the button below to get started.
              </Paragraph>
            </Card.Content>
          </Card>
        ) : (
          <FlatList
            data={complaints}
            renderItem={renderComplaint}
            keyExtractor={(item) => item.id}
            style={styles.complaintsList}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </ScrollView>

      {/* FAB for adding new complaint */}
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('AddComplaint')}
        disabled={weeklyComplaintCount >= MAX_WEEKLY_COMPLAINTS}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#1976d2',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressBar: {
    marginTop: 16,
    height: 8,
    borderRadius: 4,
  },
  progressText: {
    color: 'white',
    marginTop: 8,
    textAlign: 'center',
  },
  warningText: {
    color: '#ffeb3b',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  limitReachedText: {
    color: '#ffcdd2',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalCard: {
    margin: 20,
    padding: 20,
  },
  modalText: {
    marginVertical: 16,
  },
  modalButton: {
    marginTop: 16,
  },
  emptyCard: {
    margin: 16,
    elevation: 4,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
  },
  complaintsList: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  complaintCard: {
    margin: 8,
    elevation: 2,
  },
  complaintHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  complaintTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  complaintDescription: {
    color: '#666',
    marginBottom: 12,
  },
  complaintMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metaText: {
    fontSize: 14,
    color: '#888',
  },
  complaintTags: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 8,
  },
  categoryChip: {
    marginRight: 8,
    backgroundColor: '#e3f2fd',
  },
  priorityChip: {
    marginRight: 8,
  },
  highPriority: {
    backgroundColor: '#ffcdd2',
  },
  mediumPriority: {
    backgroundColor: '#fff3e0',
  },
  lowPriority: {
    backgroundColor: '#e8f5e9',
  },
  assignedText: {
    fontSize: 14,
    color: '#1976d2',
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#d32f2f',
  },
});

export default StudentDashboard;