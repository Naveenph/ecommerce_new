import React, { createContext, useContext, useState, useEffect } from 'react';
import { Notification } from '../types';
import { useAuth } from './AuthContext';

interface NotificationContextType {
    notifications: Notification[];
    addNotification: (message: string, type: Notification['type'], recipientRole: Notification['recipientRole'], orderId?: string) => void;
    markAsRead: (notificationId: string) => void;
    markAllAsRead: () => void;
    getUnreadCount: () => number;
    userNotifications: Notification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const { user } = useAuth();

    // Load notifications from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('notifications');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                const hydrated = parsed.map((n: any) => ({
                    ...n,
                    timestamp: new Date(n.timestamp)
                }));
                setNotifications(hydrated);
            } catch (e) {
                console.error("Failed to parse notifications", e);
            }
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [notifications]);

    // Listen for storage changes (cross-tab sync)
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'notifications' && e.newValue) {
                try {
                    const parsed = JSON.parse(e.newValue);
                    const hydrated = parsed.map((n: any) => ({
                        ...n,
                        timestamp: new Date(n.timestamp)
                    }));
                    setNotifications(hydrated);
                } catch (error) {
                    console.error("Failed to sync notifications", error);
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const addNotification = (message: string, type: Notification['type'], recipientRole: Notification['recipientRole'], orderId?: string) => {
        const newNotification: Notification = {
            id: Math.random().toString(36).substring(2, 9),
            message,
            type,
            read: false,
            recipientRole,
            timestamp: new Date(),
            orderId
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const markAsRead = (notificationId: string) => {
        setNotifications(prev => prev.map(n =>
            n.id === notificationId ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        if (!user) return;
        setNotifications(prev => prev.map(n =>
            n.recipientRole === user.role ? { ...n, read: true } : n
        ));
    };

    const userNotifications = notifications.filter(n => {
        if (!user) return false;
        return n.recipientRole === user.role;
    });

    const getUnreadCount = () => {
        return userNotifications.filter(n => !n.read).length;
    };

    return (
        <NotificationContext.Provider value={{
            notifications,
            addNotification,
            markAsRead,
            markAllAsRead,
            getUnreadCount,
            userNotifications
        }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
};
