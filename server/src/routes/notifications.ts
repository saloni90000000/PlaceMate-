import { Hono } from 'hono';
import { z } from 'zod';
import { notificationsService } from '@/services/notifications.service';

const notificationsRouter = new Hono();

// Get all notifications for a user
notificationsRouter.get('/:userId', async (c) => {
  const { userId } = c.req.param();
  const notifications = await notificationsService.getUserNotifications(userId);
  return c.json({
    success: true,
    data: notifications,
    message: 'Notifications retrieved successfully'
  });
});

// Mark notification as read
notificationsRouter.patch('/:notificationId/read/:userId', async (c) => {
  const { notificationId, userId } = c.req.param();
  await notificationsService.markAsRead(notificationId, userId);
  return c.json({
    success: true,
    message: 'Notification marked as read'
  });
});

// Send notification to user (admin/faculty only)
notificationsRouter.post('/send', async (c) => {
  const body = await c.req.json();
  const notification = await notificationsService.sendNotification(body);
  return c.json({
    success: true,
    data: notification,
    message: 'Notification sent successfully'
  }, 201);
});

// Get notification settings
notificationsRouter.get('/settings/:userId', async (c) => {
  const { userId } = c.req.param();
  const settings = await notificationsService.getNotificationSettings(userId);
  return c.json({
    success: true,
    data: settings,
    message: 'Notification settings retrieved successfully'
  });
});

// Update notification settings
notificationsRouter.put('/settings/:userId', async (c) => {
  const { userId } = c.req.param();
  const body = await c.req.json();
  const settings = await notificationsService.updateNotificationSettings(userId, body);
  return c.json({
    success: true,
    data: settings,
    message: 'Notification settings updated successfully'
  });
});

export { notificationsRouter };
