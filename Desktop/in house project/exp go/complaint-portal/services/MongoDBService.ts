import axios from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { io, Socket } from 'socket.io-client';
import { NetworkUtils } from '../utils/NetworkUtils';

// ✅ Use your actual computer IP address for mobile access
// Replace 'YOUR_COMPUTER_IP' with your actual IP (e.g., '192.168.1.100')
const YOUR_COMPUTER_IP = '10.233.249.28'; // Your actual IP from ipconfig

// FOR DEPLOYED VERSION - UPDATE THIS TO YOUR DEPLOYED BACKEND URL
// Example: 'https://your-backend-app.onrender.com' or 'https://your-backend.herokuapp.com'
// Make sure to include the protocol (http:// or https://) but NOT the trailing slash or /api
const DEPLOYED_BACKEND_URL = 'https://YOUR-DEPLOYED-BACKEND-URL-HERE.onrender.com'; // ← UPDATE THIS WHEN DEPLOYING

// Enhanced connectivity test with better error handling
const testHostConnectivity = async (host: string, port: number = 3000): Promise<boolean> => {
  try {
    const testUrl = `http://${host}:${port}/health`;
    console.log(`📡 Testing connectivity to: ${testUrl}`);
    
    // Using fetch instead of axios for better error handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(testUrl, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      console.log(`✅ Connectivity test successful with host: ${host}`);
      return true;
    } else {
      console.log(`❌ Connectivity test failed with host ${host}: HTTP ${response.status}`);
      return false;
    }
  } catch (error: any) {
    console.log(`❌ Connectivity test failed with host ${host}:`, error.message || 'Network Error');
    return false;
  }
};

// Determine API base URL and host based on environment
let API_BASE_URL: string;
let currentHost: string;

if (process.env.NODE_ENV === 'production') {
  // In production, use the deployed backend URL
  API_BASE_URL = `${DEPLOYED_BACKEND_URL.replace(/\/$/, '')}/api`;
  currentHost = DEPLOYED_BACKEND_URL.replace('http://', '').replace('https://', '').split(':')[0];
} else {
  // In development, use local IP with fallbacks
  currentHost = YOUR_COMPUTER_IP;
  API_BASE_URL = `http://${currentHost}:3000/api`;
}

// Fallback hosts for different environments (development only)
// ✅ Updated fallback order to prioritize common working configurations
const fallbackHosts = process.env.NODE_ENV === 'production' ? [] : [
  YOUR_COMPUTER_IP,    // Your actual laptop IP
  '10.0.2.2',          // Android emulator
  '127.0.0.1',         // IPv4 localhost
  'localhost',         // Default localhost
];

console.log(`🔧 Initial API Base URL set to: ${API_BASE_URL}`);

// Helper function to get working API base URL
const getWorkingApiBaseUrl = async (): Promise<string> => {
  // In production, always use the deployed backend URL
  if (process.env.NODE_ENV === 'production') {
    return `${DEPLOYED_BACKEND_URL}/api`;
  }

  // In development, try current host first
  let host = currentHost;
  
  // Test current host
  const isCurrentHostWorking = await testHostConnectivity(host, 3000);
  if (isCurrentHostWorking) {
    return `http://${host}:3000/api`;
  }

  // Try fallback hosts
  for (const fallbackHost of fallbackHosts) {
    const isFallbackHostWorking = await testHostConnectivity(fallbackHost, 3000);
    if (isFallbackHostWorking) {
      console.log(`✅ Fallback connectivity test successful with host: ${fallbackHost}`);
      host = fallbackHost;
      currentHost = fallbackHost; // Update global host
      return `http://${host}:3000/api`;
    }
  }

  // If all else fails, return the original URL but log a warning
  console.log(`⚠️ All connectivity tests failed, using original URL: ${API_BASE_URL}`);
  console.log('💡 Troubleshooting tips:');
  console.log('   1. Make sure the server is running (npm start or node server.js)');
  console.log('   2. Check Windows Firewall settings to allow Node.js network access');
  console.log('   3. If using Android emulator, try using 10.0.2.2 as the host');
  console.log('   4. If using a physical device, ensure both devices are on the same network');
  return API_BASE_URL;
};

// Socket.IO client instance
let socket: Socket | null = null;

// Initialize Socket.IO connection
const initSocket = (userId: string) => {
  if (socket) {
    socket.disconnect();
  }
  
  // In production, use the deployed backend URL; in development, use current host
  let socketHost = process.env.NODE_ENV === 'production' ? DEPLOYED_BACKEND_URL : `http://${currentHost}:3000`;
  const socketUrl = socketHost;
  console.log(`🔌 Initializing Socket.IO connection to: ${socketUrl}`);
  
  socket = io(socketUrl, {
    transports: ['websocket'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });
  
  socket.on('connect', () => {
    console.log(`✅ Socket.IO connected with ID: ${socket?.id}`);
    // Register user with socket server
    socket?.emit('register', userId);
  });
  
  socket.on('disconnect', () => {
    console.log('🔌 Socket.IO disconnected');
  });
  
  socket.on('connect_error', (error) => {
    console.log('🔌 Socket.IO connection error:', error);
  });
  
  return socket;
};

// Function to listen for notifications
const listenForNotifications = (event: string, callback: (data: any) => void) => {
  if (socket) {
    socket.on(event, callback);
    console.log(`👂 Listening for ${event} notifications`);
  }
};

// Function to stop listening for notifications
const stopListeningForNotifications = (event: string, callback: (data: any) => void) => {
  if (socket) {
    socket.off(event, callback);
    console.log(`🔇 Stopped listening for ${event} notifications`);
  }
};

// ✅ Simple connectivity test function
const testConnectivity = async () => {
  try {
    const baseUrl = await getWorkingApiBaseUrl();
    const testUrl = baseUrl.replace('/api', '/health');
    console.log(`📡 Testing connectivity to: ${testUrl}`);
    
    // Using fetch instead of axios for better error handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(testUrl, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      console.log('✅ Connectivity test successful');
      return true;
    } else {
      console.log(`❌ Connectivity test failed: HTTP ${response.status}`);
      return false;
    }
  } catch (error: any) {
    console.log(`❌ Connectivity test failed:`, error.message || 'Network Error');
    return false;
  }
};

// ✅ Interfaces
export interface UserProfile {
  id: string;
  email: string;
  role: 'student' | 'professor' | 'admin';
  status: 'pending' | 'approved' | 'rejected';
  fullName: string;
  collegeId?: string;
  course?: string;
  department?: string;
  professorId?: string;
  createdAt: Date;
}

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  topic: string;
  description: string;
  course: string;
  department: string;
  category: 'Hostel' | 'Academics' | 'Finance' | 'Maintenance' | 'Other';
  priority: 'Low' | 'Medium' | 'High';
  status: 'submitted' | 'pending' | 'in_progress' | 'solved' | 'rejected';
  assignedProfessorId?: string;
  assignedProfessorName?: string;
  assignedAdminId?: string;
  assignedAdminName?: string;
  solvedByProfessorId?: string;
  solvedByProfessorName?: string;
  replies: ComplaintReply[];
  attachments: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ComplaintReply {
  id: string;
  userId: string;
  userName: string;
  userRole: 'student' | 'professor' | 'admin';
  message: string;
  createdAt: Date;
}

class MongoDBService {
  private token: string | null = null;
  private isServerReachable: boolean = false;
  private userCache: Map<string, { data: any; timestamp: number }> = new Map();
  private complaintCache: Map<string, { data: any; timestamp: number }> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000;
  private readonly SHORT_CACHE_DURATION = 30 * 1000;
  private currentUserId: string | null = null;

  // ✅ Server health check
  private async checkServerHealth(): Promise<boolean> {
    try {
      const healthUrl = process.env.NODE_ENV === 'production' 
        ? `${DEPLOYED_BACKEND_URL}/health` 
        : `http://${currentHost}:3000/health`;
      console.log(`🩺 Checking server health at: ${healthUrl}`);
      
      // Using fetch instead of axios for better error handling
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
      
      const response = await fetch(healthUrl, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      clearTimeout(timeoutId);
      
      this.isServerReachable = response.ok;
      console.log(`🏥 Server health check: ${this.isServerReachable ? 'HEALTHY' : 'UNHEALTHY'}`);
      return this.isServerReachable;
    } catch (error: any) {
      console.log('🏥 Server health check failed:', error.message || 'Unknown error');
      this.isServerReachable = false;
      return false;
    }
  }

  // ✅ Token management
  private async loadToken() {
    try {
      const storedToken = await AsyncStorage.getItem('authToken');
      if (storedToken) {
        this.token = storedToken;
        console.log('✅ Token loaded from storage');
      } else {
        console.log('⚠️ No token found in storage');
      }
    } catch (error) {
      console.error('Error loading token:', error);
    }
  }

  private async setToken(token: string) {
    this.token = token;
    try {
      await AsyncStorage.setItem('authToken', token);
      console.log('✅ Token saved to storage');
    } catch (error) {
      console.error('Error storing token:', error);
    }
  }

  private async getHeaders() {
    if (!this.token) {
      console.log('🔍 No token in memory, attempting to load from storage...');
      await this.loadToken();
    }
    
    console.log('🔐 Creating headers with token:', this.token ? 'Token present' : 'No token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
    };
    
    console.log('📋 Headers created:', headers);
    
    return headers;
  }

  // ✅ Cache helpers
  private getCachedData(key: string, useShortCache: boolean = false): any | null {
    const cache = useShortCache ? this.complaintCache : this.userCache;
    const cached = cache.get(key);
    const cacheDuration = useShortCache ? this.SHORT_CACHE_DURATION : this.CACHE_DURATION;
    if (cached && Date.now() - cached.timestamp < cacheDuration) return cached.data;
    return null;
  }

  private setCachedData(key: string, data: any, useShortCache: boolean = false): void {
    const cache = useShortCache ? this.complaintCache : this.userCache;
    cache.set(key, { data, timestamp: Date.now() });
  }

  private clearCache(): void {
    this.userCache.clear();
    this.complaintCache.clear();
  }

  // ✅ Listen for real-time notifications
  onUserApproved(callback: (data: any) => void): void {
    listenForNotifications('userApproved', callback);
  }

  onComplaintStatusUpdated(callback: (data: any) => void): void {
    listenForNotifications('complaintStatusUpdated', callback);
  }

  onComplaintReplyAdded(callback: (data: any) => void): void {
    listenForNotifications('complaintReplyAdded', callback);
  }

  // ✅ Stop listening for real-time notifications
  offUserApproved(callback: (data: any) => void): void {
    stopListeningForNotifications('userApproved', callback);
  }

  offComplaintStatusUpdated(callback: (data: any) => void): void {
    stopListeningForNotifications('complaintStatusUpdated', callback);
  }

  offComplaintReplyAdded(callback: (data: any) => void): void {
    stopListeningForNotifications('complaintReplyAdded', callback);
  }

  // ✅ Sign Up
  async signUp(email: string, password: string, userData: Partial<UserProfile>) {
    try {
      let endpoint = '';
      let requestBody: any = { email, password };

      const baseUrl = await getWorkingApiBaseUrl();

      if (userData.role === 'student') {
        endpoint = `${baseUrl}/register/student`;
        requestBody = {
          ...requestBody,
          name: userData.fullName,
          collegeId: userData.collegeId,
          course: userData.course,
        };
      } else if (userData.role === 'professor') {
        endpoint = `${baseUrl}/register/professor`;
        requestBody = {
          ...requestBody,
          name: userData.fullName,
          professorId: userData.professorId,
          department: userData.department,
        };
      } else {
        throw new Error('Invalid role for signup');
      }

      console.log('Sending signup request to:', endpoint);
      const response = await axios.post(endpoint, requestBody);
      this.clearCache();
      return response.data;
    } catch (error: any) {
      console.error('Signup error:', error);
      if (error.response) {
        // Server responded with error status
        throw new Error(error.response.data.message || 'Unable to connect to the server. Please ensure backend is running on port 3000.');
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('Unable to connect to the server. Please check your internet connection and ensure the backend server is running on port 3000.');
      } else {
        // Something else happened
        throw new Error('An unexpected error occurred during signup.');
      }
    }
  }

  // ✅ Sign In
  async signIn(email: string, password: string) {
    try {
      console.log(`🔐 Attempting login for: ${email}`);
      
      const baseUrl = await getWorkingApiBaseUrl();
      console.log(`🌐 API URL: ${baseUrl}`);

      const isConnected = await testConnectivity();
      if (!isConnected) {
        console.log('⚠️ Connectivity test failed. Trying anyway...');
      }

      const response = await axios.post(`${baseUrl}/login`, {
        email: email.trim().toLowerCase(),
        password,
      }, { timeout: 10000 });

      console.log('✅ Login successful');
      console.log('🔑 Token received:', response.data.token ? 'Token present' : 'No token');
      
      if (response.data.token) {
        await this.setToken(response.data.token);
      }
      
      // Initialize Socket.IO connection
      if (response.data.user && response.data.user._id) {
        this.currentUserId = response.data.user._id;
        initSocket(response.data.user._id);
      }
      
      return response.data;
    } catch (error: any) {
      console.error('❌ SignIn failed:', error.message || 'Unknown error');
      if (error.response) {
        console.error('❌ Server response:', error.response.status, error.response.data);
        // Server responded with error status
        throw new Error(error.response.data.message || 'Invalid credentials. Please check your email and password.');
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('Unable to connect to the backend. Please ensure the server is running on the correct IP and port 3000.');
      } else {
        // Something else happened
        throw new Error('An unexpected error occurred during login.');
      }
    }
  }

  // ✅ Logout
  async logout() {
    this.token = null;
    this.currentUserId = null;
    this.clearCache();
    
    // Disconnect Socket.IO
    if (socket) {
      socket.disconnect();
      socket = null;
    }
    
    try {
      await AsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Error removing token:', error);
    }
  }

  // ✅ Fetch current user
  async getCurrentUser(): Promise<UserProfile | null> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const headers = await this.getHeaders();
      console.log('🔍 getCurrentUser: Making request with headers:', headers);
      
      const response = await axios.get(`${baseUrl}/auth/me`, { headers });
      const user = response.data ? { ...response.data, id: response.data._id } : null;
      
      console.log('✅ getCurrentUser: Successfully fetched user:', user?.email);
      
      // Initialize Socket.IO connection
      if (user && user.id) {
        this.currentUserId = user.id;
        initSocket(user.id);
      }
      
      return user;
    } catch (error: any) {
      console.error('❌ Error fetching current user:', error.message || 'Unknown error');
      console.error('❌ Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        headers: error.response?.headers
      });
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        console.log('🔐 401 Unauthorized - Clearing invalid token');
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
          console.log('✅ Token removed from storage');
        } catch (storageError) {
          console.error('❌ Error removing invalid token:', storageError);
        }
        // Return null to indicate user needs to log in again
        return null;
      }
      
      return null;
    }
  }

  // ✅ User management operations
  async getAllUsers(): Promise<UserProfile[]> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/users`, { headers: await this.getHeaders() });
      return response.data.map((user: any) => ({ 
        ...user, 
        id: user._id,
        fullName: user.name,
        department: user.department
      }));
    } catch (error: any) {
      console.error('Error fetching all users:', error.message || 'Unknown error');
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (storageError) {
          console.error('Error removing invalid token:', storageError);
        }
        // Re-throw the error so the calling component can handle it
        throw new Error('Unauthorized. Please log in again.');
      }
      
      throw error;
    }
  }

  async getPendingUsers(): Promise<UserProfile[]> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/users/pending`, { headers: await this.getHeaders() });
      return response.data.map((user: any) => ({ ...user, id: user._id }));
    } catch (error: any) {
      console.error('Error fetching pending users:', error.message || 'Unknown error');
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (storageError) {
          console.error('Error removing invalid token:', storageError);
        }
        // Re-throw the error so the calling component can handle it
        throw new Error('Unauthorized. Please log in again.');
      }
      
      throw error;
    }
  }

  async approveUser(userId: string): Promise<void> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      await axios.patch(`${baseUrl}/users/${userId}/approve`, {}, { headers: await this.getHeaders() });
    } catch (error: any) {
      console.error('Error approving user:', error.message || 'Unknown error');
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (storageError) {
          console.error('Error removing invalid token:', storageError);
        }
        // Re-throw the error so the calling component can handle it
        throw new Error('Unauthorized. Please log in again.');
      }
      
      throw error;
    }
  }

  async rejectUser(userId: string): Promise<void> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      await axios.patch(`${baseUrl}/users/${userId}/reject`, {}, { headers: await this.getHeaders() });
    } catch (error: any) {
      console.error('Error rejecting user:', error.message || 'Unknown error');
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (storageError) {
          console.error('Error removing invalid token:', storageError);
        }
        // Re-throw the error so the calling component can handle it
        throw new Error('Unauthorized. Please log in again.');
      }
      
      throw error;
    }
  }

  // ✅ Assign complaint to professor (admin only)
  async assignComplaintToProfessor(complaintId: string, professorId: string): Promise<Complaint> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.patch(
        `${baseUrl}/complaints/${complaintId}/assign`,
        { professorId },
        { headers: await this.getHeaders() }
      );
      return {
        ...response.data,
        id: response.data._id,
        studentName: response.data.studentId?.name || response.data.studentName || 'Unknown Student',
        studentEmail: response.data.studentId?.email || response.data.studentEmail || 'Unknown Email',
        department: response.data.department || response.data.course || 'Unknown Department',
        solvedByProfessorId: response.data.solvedByProfessorId,
        solvedByProfessorName: response.data.solvedByProfessorName,
        replies: response.data.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      };
    } catch (error: any) {
      console.error('Error assigning complaint to professor:', error.message || 'Unknown error');
      throw error;
    }
  }

  // ✅ Complaint operations
  async createComplaint(
    complaintData: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'replies'>
  ): Promise<string> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.post(`${baseUrl}/complaints`, complaintData, {
        headers: await this.getHeaders(),
      });
      return response.data._id;
    } catch (error: any) {
      console.error('Error creating complaint:', error.message || 'Unknown error');
      throw error;
    }
  }

  async getComplaintsByStudent(studentId: string): Promise<Complaint[]> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/complaints/student/${studentId}`, {
        headers: await this.getHeaders(),
      });
      return response.data.map((c: any) => ({
        ...c,
        id: c._id,
        studentName: c.studentId?.name || 'Your Information',
        studentEmail: c.studentId?.email || 'Your Email',
        department: c.department || c.course || 'Unknown Department',
        assignedAdminId: c.assignedAdminId,
        assignedAdminName: c.assignedAdminName,
        solvedByProfessorId: c.solvedByProfessorId,
        solvedByProfessorName: c.solvedByProfessorName,
        replies: c.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      }));
    } catch (error: any) {
      console.error('Error fetching complaints by student:', error.message || 'Unknown error');
      throw error;
    }
  }

  // ✅ New method to get complaints count for current week
  async getWeeklyComplaintCount(studentId: string): Promise<number> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/complaints/student/${studentId}/weekly-count`, {
        headers: await this.getHeaders(),
      });
      return response.data.count || 0;
    } catch (error: any) {
      console.error('Error fetching weekly complaint count:', error.message || 'Unknown error');
      throw error;
    }
  }

  // ✅ Check if student has exceeded complaint limit
  async checkStudentComplaintLimit(studentId: string): Promise<{ exceeded: boolean; count: number; limit: number }> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/complaints/student/${studentId}/exceeded-limit`, {
        headers: await this.getHeaders(),
      });
      return response.data;
    } catch (error: any) {
      console.error('Error checking student complaint limit:', error.message || 'Unknown error');
      throw error;
    }
  }

  async getComplaintsByProfessor(professorId: string): Promise<Complaint[]> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/complaints/professor/${professorId}`, {
        headers: await this.getHeaders(),
      });
      return response.data.map((c: any) => ({
        ...c,
        id: c._id,
        studentName: c.studentId?.name || 'Student Information Restricted',
        studentEmail: c.studentId?.email || 'Student Information Restricted',
        department: c.department || c.course || 'Unknown Department',
        assignedAdminId: c.assignedAdminId,
        assignedAdminName: c.assignedAdminName,
        solvedByProfessorId: c.solvedByProfessorId,
        solvedByProfessorName: c.solvedByProfessorName,
        replies: c.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      }));
    } catch (error: any) {
      console.error('Error fetching complaints by professor:', error.message || 'Unknown error');
      throw error;
    }
  }

  async updateComplaintStatus(complaintId: string, status: Complaint['status']): Promise<Complaint> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.patch(
        `${baseUrl}/complaints/${complaintId}/status`, 
        { status }, 
        { headers: await this.getHeaders() }
      );
      
      return {
        ...response.data,
        id: response.data._id,
        studentName: response.data.studentId?.name || response.data.studentName || 'Unknown Student',
        studentEmail: response.data.studentId?.email || response.data.studentEmail || 'Unknown Email',
        department: response.data.department || response.data.course || 'Unknown Department',
        assignedAdminId: response.data.assignedAdminId,
        assignedAdminName: response.data.assignedAdminName,
        solvedByProfessorId: response.data.solvedByProfessorId,
        solvedByProfessorName: response.data.solvedByProfessorName,
        replies: response.data.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      };
    } catch (error: any) {
      console.error('Error updating complaint status:', error.message || 'Unknown error');
      throw error;
    }
  }

  async uploadAttachment(file: any, complaintId: string): Promise<string> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('complaintId', complaintId);

      const response = await axios.post(`${baseUrl}/complaints/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(this.token && { Authorization: `Bearer ${this.token}` }),
        },
      });

      return response.data.url;
    } catch (error: any) {
      console.error('Error uploading attachment:', error.message || 'Unknown error');
      throw error;
    }
  }

  async addReply(complaintId: string, reply: Omit<ComplaintReply, 'id' | 'createdAt'>): Promise<Complaint> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.post(
        `${baseUrl}/complaints/${complaintId}/reply`, 
        reply, 
        { headers: await this.getHeaders() }
      );
      
      return {
        ...response.data,
        id: response.data._id,
        studentName: response.data.studentId?.name || response.data.studentName || 'Unknown Student',
        studentEmail: response.data.studentId?.email || response.data.studentEmail || 'Unknown Email',
        department: response.data.department || response.data.course || 'Unknown Department',
        assignedAdminId: response.data.assignedAdminId,
        assignedAdminName: response.data.assignedAdminName,
        solvedByProfessorId: response.data.solvedByProfessorId,
        solvedByProfessorName: response.data.solvedByProfessorName,
        replies: response.data.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      };
    } catch (error: any) {
      console.error('Error adding reply:', error.message || 'Unknown error');
      throw error;
    }
  }

  // ✅ Get all complaints (admin only)
  async getAllComplaints(): Promise<Complaint[]> {
    try {
      const baseUrl = await getWorkingApiBaseUrl();
      const response = await axios.get(`${baseUrl}/complaints`, { headers: await this.getHeaders() });
      return response.data.map((c: any) => ({
        ...c,
        id: c._id,
        studentName: c.studentId?.name || c.studentName || 'Unknown Student',
        studentEmail: c.studentId?.email || c.studentEmail || 'Unknown Email',
        department: c.department || c.course || 'Unknown Department',
        assignedAdminId: c.assignedAdminId,
        assignedAdminName: c.assignedAdminName,
        solvedByProfessorId: c.solvedByProfessorId,
        solvedByProfessorName: c.solvedByProfessorName,
        replies: c.replies.map((r: any) => ({ ...r, id: r._id, createdAt: new Date(r.createdAt) })),
      }));
    } catch (error: any) {
      console.error('Error fetching all complaints:', error.message || 'Unknown error');
      
      // Handle 401 errors specifically
      if (error.response && error.response.status === 401) {
        // Clear the invalid token
        this.token = null;
        try {
          await AsyncStorage.removeItem('authToken');
        } catch (storageError) {
          console.error('Error removing invalid token:', storageError);
        }
        // Re-throw the error so the calling component can handle it
        throw new Error('Unauthorized. Please log in again.');
      }
      
      throw error;
    }
  }
}

export const mongoService = new MongoDBService();
export default mongoService;