import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './MongoDBAuthContext';
import { mongoService } from '../services/MongoDBService';

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { user } = useAuth();

  // Add a new notification
  const addNotification = (message: string, type: Notification['type'] = 'info') => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      timestamp: new Date(),
      read: false,
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Mark a notification as read
  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  // Clear all notifications
  const clearNotifications = () => {
    setNotifications([]);
  };

  // Calculate unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Set up Socket.IO listeners when user is authenticated
  useEffect(() => {
    if (user && user.id) {
      // Listen for user approval notifications
      const handleUserApproved = (data: any) => {
        addNotification(data.message || 'Your account has been approved!', 'success');
      };
      
      // Listen for complaint status update notifications
      const handleComplaintStatusUpdated = (data: any) => {
        addNotification(data.message || 'Your complaint status has been updated', 'info');
      };
      
      // Listen for complaint reply notifications
      const handleComplaintReplyAdded = (data: any) => {
        addNotification(data.message || 'A new reply has been added to your complaint', 'info');
      };
      
      // Register the listeners
      mongoService.onUserApproved(handleUserApproved);
      mongoService.onComplaintStatusUpdated(handleComplaintStatusUpdated);
      mongoService.onComplaintReplyAdded(handleComplaintReplyAdded);
      
      // Cleanup function
      return () => {
        mongoService.offUserApproved(handleUserApproved);
        mongoService.offComplaintStatusUpdated(handleComplaintStatusUpdated);
        mongoService.offComplaintReplyAdded(handleComplaintReplyAdded);
      };
    }
  }, [user]);

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};