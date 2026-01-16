import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/notification.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.html',
  styleUrls: ['./notification-list.css'],
  standalone: true,
  imports: [CommonModule, DatePipe], // Add DatePipe for formatting
  changeDetection: ChangeDetectionStrategy.Default
})
export class NotificationListComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  organiserNotifications: Notification[] = [];
  participantNotifications: Notification[] = [];
  isLoading = true; // Set to true initially as data is loaded via subscription
  error = '';
  private notificationsSubscription: Subscription | undefined;

  constructor(private notificationService: NotificationService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('NotificationListComponent: ngOnInit called');
    this.notificationsSubscription = this.notificationService.notifications$.subscribe(
      (data: Notification[]) => {
        console.log('NotificationListComponent: Notifications updated', data);
        this.notifications = data;
        this.categorizeNotifications();
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      },
      (err) => {
        console.error('NotificationListComponent: Error subscribing to notifications', err);
        this.error = 'Impossible de charger les notifications. Veuillez réessayer.';
        this.isLoading = false;
        this.cdr.detectChanges(); // Force change detection
      }
    );
    // Initial load is handled by the polling in NotificationService,
    // but we can trigger a fetch immediately if needed.
    // this.notificationService.getNotifications().subscribe();
  }

  private categorizeNotifications(): void {
    const organisers: Notification[] = [];
    const participants: Notification[] = [];

    for (const n of this.notifications) {
      const msg = (n.message || '').toLowerCase();
      // Simple heuristic: messages about new participants or starting with 📢 are organiser-focused
      if (msg.includes('nouveau participant') || msg.startsWith('📢') || msg.includes("s'est inscrit") || msg.includes('inscrit')) {
        organisers.push(n);
      } else {
        participants.push(n);
      }
    }

    this.organiserNotifications = organisers;
    this.participantNotifications = participants;
  }

  ngOnDestroy(): void {
    if (this.notificationsSubscription) {
      this.notificationsSubscription.unsubscribe();
    }
  }

  markAsRead(id: number): void {
    this.notificationService.markAsRead(id).subscribe({
      next: () => {
        // The service's tap operator will update the subject, which will update this component
        console.log(`Notification ${id} marked as read.`);
      },
      error: (err) => {
        console.error('NotificationListComponent: Error marking notification as read', err);
        this.error = 'Impossible de marquer la notification comme lue. Veuillez réessayer.';
      }
    });
  }

  // This method needs to be implemented in NotificationService if desired
  // For now, I'll remove the call from HTML or provide a placeholder
  markAllAsRead(): void {
    // Implement logic to mark all as read if needed, or remove this button
    console.warn('Mark all as read functionality not yet implemented.');
    this.error = 'La fonction "Marquer tout comme lu" n\'est pas encore implémentée.';
  }

  deleteNotification(id: number): void {
    this.notificationService.deleteNotification(id).subscribe({
      next: () => {
        // The service's tap operator will update the subject, which will update this component
        console.log(`Notification ${id} deleted.`);
        window.location.reload(); // Add this line to reload the page
      },
      error: (err) => {
        console.error('NotificationListComponent: Error deleting notification', err);
        this.error = 'Impossible de supprimer la notification. Veuillez réessayer.';
      }
    });
  }
}
