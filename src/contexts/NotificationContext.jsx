import { createContext, useCallback, useContext, useState } from 'react';

const NotificationContext = createContext(null);

/**
 * Provides toast notification state and helpers across the application.
 */
export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const dismissNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    ({ type = 'info', title, message, duration = 4500 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setNotifications((prev) => [...prev, { id, type, title, message }]);

      if (duration > 0) {
        setTimeout(() => {
          dismissNotification(id);
        }, duration);
      }
      return id;
    },
    [dismissNotification]
  );

  return (
    <NotificationContext.Provider value={{ notifications, notify, dismissNotification }}>
      {children}
    </NotificationContext.Provider>
  );
}

/**
 * Hook to trigger and read application notifications.
 */
export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
