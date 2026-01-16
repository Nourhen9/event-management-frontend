import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, timer } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { Notification } from '../models/notification.model';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = `${environment.apiUrl}/api/notifications`;
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  private unreadCountSubject = new BehaviorSubject<number>(0);
  public unreadCount$ = this.unreadCountSubject.asObservable();

  private pollingInterval = 30000;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {
    this.authService.token$.subscribe(token => {
      if (token) {
        this.startPolling();
      } else {
        this.stopPolling();
      }
    });
  }

  private pollingSubscription: any;

  private startPolling(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
    this.pollingSubscription = timer(0, this.pollingInterval).pipe(
      switchMap(() => this.getNotifications()),
      catchError(error => {
        console.error('Error during notification polling:', error);
        return [];
      })
    ).subscribe(notifications => {
      this.notificationsSubject.next(notifications);
      this.updateUnreadCount(notifications);
    });
  }

  private stopPolling(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
      this.pollingSubscription = null;
    }
    this.notificationsSubject.next([]);
    this.unreadCountSubject.next(0);
  }

  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.apiUrl).pipe(
      tap(notifications => {
        this.updateUnreadCount(notifications);
      })
    );
  }

  markAsRead(notificationId: number): Observable<Notification> {
    return this.http.put<Notification>(`${this.apiUrl}/${notificationId}/read`, {}).pipe(
      tap(updatedNotification => {
        const currentNotifications = this.notificationsSubject.getValue();
        const updatedList = currentNotifications.map(n =>
          n.id === updatedNotification.id ? { ...n, readStatus: true } : n
        );
        this.notificationsSubject.next(updatedList);
        this.updateUnreadCount(updatedList);
      })
    );
  }

  deleteNotification(notificationId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${notificationId}`).pipe(
      tap(() => {
        const currentNotifications = this.notificationsSubject.getValue();
        const updatedList = currentNotifications.filter(n => n.id !== notificationId);
        this.notificationsSubject.next(updatedList);
        this.updateUnreadCount(updatedList);
      })
    );
  }

  private updateUnreadCount(notifications: Notification[]): void {
    const unread = notifications.filter(n => !n.readStatus).length;
    this.unreadCountSubject.next(unread);
  }
}
