import { useState } from 'react';

interface NotificationOptions {
  title: string;
  options?: NotificationOptions;
}

export const useNotification = () => {
  const [permission, setPermission] = useState<NotificationPermission>(Notification.permission);

  const requestPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(setPermission);
    }
  };

  const notify = ({ title, options = {} }: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { permission, requestPermission, notify };
};