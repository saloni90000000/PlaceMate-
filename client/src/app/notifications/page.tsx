'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Bell,
  BellRing,
  Settings,
  Check,
  X,
  Clock,
  AlertCircle,
  CheckCircle,
  Info,
  Briefcase,
  BookOpen,
  Palette
} from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'event' | 'reminder' | 'system' | 'placement';
  read: boolean;
  createdAt: string;
  data?: any;
}

interface NotificationSettings {
  email: boolean;
  whatsapp: boolean;
  push: boolean;
  eventReminders: boolean;
  placementUpdates: boolean;
  systemAnnouncements: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>({
    email: true,
    whatsapp: true,
    push: true,
    eventReminders: true,
    placementUpdates: true,
    systemAnnouncements: false
  });

  useEffect(() => {
    // Simulate loading notifications data
    setNotifications([
      {
        id: '1',
        title: 'New Placement Drive',
        message: 'Google is conducting placement interviews tomorrow',
        type: 'placement',
        read: false,
        createdAt: new Date().toISOString(),
        data: { eventId: '1' }
      },
      {
        id: '2',
        title: 'Event Reminder',
        message: 'Mid-term examinations start in 2 days',
        type: 'reminder',
        read: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        data: { eventId: '2' }
      },
      {
        id: '3',
        title: 'System Update',
        message: 'New features added to PlaceMate platform',
        type: 'system',
        read: false,
        createdAt: new Date(Date.now() - 172800000).toISOString()
      },
      {
        id: '4',
        title: 'Cultural Event Registration Open',
        message: 'Registration for Cultural Fest 2024 is now open',
        type: 'event',
        read: false,
        createdAt: new Date(Date.now() - 259200000).toISOString()
      }
    ]);
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'placement': return <Briefcase className="h-5 w-5 text-blue-600" />;
      case 'event': return <BookOpen className="h-5 w-5 text-green-600" />;
      case 'reminder': return <Clock className="h-5 w-5 text-orange-600" />;
      case 'system': return <Info className="h-5 w-5 text-purple-600" />;
      default: return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'placement': return 'border-l-blue-500';
      case 'event': return 'border-l-green-500';
      case 'reminder': return 'border-l-orange-500';
      case 'system': return 'border-l-purple-500';
      default: return 'border-l-gray-500';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
              <p className="text-lg text-gray-600">Stay updated with your latest updates</p>
            </div>
            {unreadCount > 0 && (
              <Button onClick={markAllAsRead} variant="outline">
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Notifications List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Recent Notifications
                  {unreadCount > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {unreadCount}
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>Your latest updates and reminders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <BellRing className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No notifications yet</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-l-4 rounded-r-lg ${getNotificationColor(notification.type)} ${
                        !notification.read ? 'bg-blue-50' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          {getNotificationIcon(notification.type)}
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                                {notification.title}
                              </h3>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                              )}
                            </div>
                            <p className={`text-sm mt-1 ${!notification.read ? 'text-gray-700' : 'text-gray-600'}`}>
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(notification.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {!notification.read && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <Button size="sm" variant="ghost">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Settings Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Notification Settings
                </CardTitle>
                <CardDescription>Customize how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Email Notifications</label>
                      <p className="text-xs text-gray-600">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.email}
                      onCheckedChange={(checked) =>
                        setSettings(prev => ({ ...prev, email: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">WhatsApp Notifications</label>
                      <p className="text-xs text-gray-600">Receive notifications via WhatsApp</p>
                    </div>
                    <Switch
                      checked={settings.whatsapp}
                      onCheckedChange={(checked) =>
                        setSettings(prev => ({ ...prev, whatsapp: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Push Notifications</label>
                      <p className="text-xs text-gray-600">Receive push notifications in app</p>
                    </div>
                    <Switch
                      checked={settings.push}
                      onCheckedChange={(checked) =>
                        setSettings(prev => ({ ...prev, push: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-medium mb-4">Notification Types</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium">Event Reminders</label>
                        <p className="text-xs text-gray-600">Reminders for upcoming events</p>
                      </div>
                      <Switch
                        checked={settings.eventReminders}
                        onCheckedChange={(checked) =>
                          setSettings(prev => ({ ...prev, eventReminders: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium">Placement Updates</label>
                        <p className="text-xs text-gray-600">Updates about placement drives</p>
                      </div>
                      <Switch
                        checked={settings.placementUpdates}
                        onCheckedChange={(checked) =>
                          setSettings(prev => ({ ...prev, placementUpdates: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium">System Announcements</label>
                        <p className="text-xs text-gray-600">Platform updates and announcements</p>
                      </div>
                      <Switch
                        checked={settings.systemAnnouncements}
                        onCheckedChange={(checked) =>
                          setSettings(prev => ({ ...prev, systemAnnouncements: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
