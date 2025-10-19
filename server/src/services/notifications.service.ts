export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'event' | 'reminder' | 'system' | 'placement';
  read: boolean;
  createdAt: string;
  data?: any; // Additional data for the notification
}

export interface NotificationSettings {
  email: boolean;
  whatsapp: boolean;
  push: boolean;
  eventReminders: boolean;
  placementUpdates: boolean;
  systemAnnouncements: boolean;
}

export class NotificationsService {
  async getUserNotifications(userId: string): Promise<Notification[]> {
    // In a real implementation, this would query the database
    // For now, return mock data
    return [
      {
        id: '1',
        userId,
        title: 'New Placement Drive',
        message: 'Google is conducting placement interviews tomorrow',
        type: 'placement',
        read: false,
        createdAt: new Date().toISOString(),
        data: { eventId: '1' }
      },
      {
        id: '2',
        userId,
        title: 'Event Reminder',
        message: 'Mid-term examinations start in 2 days',
        type: 'reminder',
        read: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        data: { eventId: '2' }
      }
    ];
  }

  async markAsRead(notificationId: string, userId: string): Promise<void> {
    // In a real implementation, this would update the database
    console.log(`Marking notification ${notificationId} as read for user ${userId}`);
  }

  async sendNotification(data: {
    userId: string;
    title: string;
    message: string;
    type: 'event' | 'reminder' | 'system' | 'placement';
    data?: any;
  }): Promise<Notification> {
    // In a real implementation, this would:
    // 1. Save to database
    // 2. Send via WhatsApp if enabled
    // 3. Send via email if enabled
    // 4. Send push notification if enabled

    const notification: Notification = {
      id: Date.now().toString(),
      userId: data.userId,
      title: data.title,
      message: data.message,
      type: data.type,
      read: false,
      createdAt: new Date().toISOString(),
      data: data.data
    };

    // Here you would integrate with:
    // - WhatsApp Business API
    // - Email service (SendGrid, etc.)
    // - Push notification service (Firebase, etc.)

    return notification;
  }

  async getNotificationSettings(userId: string): Promise<NotificationSettings> {
    // In a real implementation, this would query user preferences from database
    return {
      email: true,
      whatsapp: true,
      push: true,
      eventReminders: true,
      placementUpdates: true,
      systemAnnouncements: false
    };
  }

  async updateNotificationSettings(userId: string, settings: Partial<NotificationSettings>): Promise<NotificationSettings> {
    // In a real implementation, this would update user preferences in database
    const currentSettings = await this.getNotificationSettings(userId);
    return { ...currentSettings, ...settings };
  }

  async scheduleReminder(eventId: string, userId: string, reminderTime: Date): Promise<void> {
    // In a real implementation, this would:
    // 1. Schedule a job to send reminder at specified time
    // 2. Check user notification preferences
    // 3. Send via preferred channels

    console.log(`Scheduling reminder for event ${eventId} to user ${userId} at ${reminderTime}`);
  }
}

export const notificationsService = new NotificationsService();
