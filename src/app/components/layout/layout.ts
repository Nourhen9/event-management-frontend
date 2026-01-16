import { Component, OnInit, OnDestroy, ChangeDetectorRef, HostListener, ElementRef, ViewChild } from '@angular/core'; // Import ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service'; // Import NotificationService
import { Subscription } from 'rxjs'; // Import Subscription

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class LayoutComponent implements OnInit, OnDestroy { // Implement OnDestroy
  isLoggedIn = false;
  userEmail = '';
  userRole = '';
  showDropdown = false;
  showSignupDropdown = false; 
  unreadNotificationsCount = 0; // New property for unread count
  private authSubscription: Subscription | undefined; // Subscription for authService.token$
  private notificationSubscription: Subscription | undefined; // Subscription for unreadCount$
 @ViewChild('dropdownContainer') dropdownContainer!: ElementRef;
  @ViewChild('signupDropdownContainer') signupDropdownContainer!: ElementRef; 
 constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService, // Inject NotificationService
    private cdr: ChangeDetectorRef // Inject ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.authSubscription = this.authService.token$.subscribe(token => {
      this.isLoggedIn = !!token;
      if (this.isLoggedIn) {
        const user = this.authService.getUserFromToken();
        this.userEmail = user?.sub || user?.email || '';
        this.userRole = user?.role || ''; // Correctly get role from token
        
        // Subscribe to unread notifications count when logged in
        this.notificationSubscription = this.notificationService.unreadCount$.subscribe(count => {
          this.unreadNotificationsCount = count;
          this.cdr.detectChanges(); // Force change detection
        });
      } else {
        this.userEmail = '';
        this.userRole = '';
        this.unreadNotificationsCount = 0; // Reset count on logout
        if (this.notificationSubscription) {
          this.notificationSubscription.unsubscribe(); // Unsubscribe on logout
        }
      }
      this.cdr.detectChanges(); // Force change detection
    });
  }

  ngOnDestroy(): void { // Implement ngOnDestroy to prevent memory leaks
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
    if (this.notificationSubscription) {
      this.notificationSubscription.unsubscribe();
    }
  }
   toggleSignupDropdown() {
    this.showSignupDropdown = !this.showSignupDropdown;
  }

  closeSignupDropdown() {
    this.showSignupDropdown = false;
  }
 @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (this.dropdownContainer && !this.dropdownContainer.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
    if (this.signupDropdownContainer && !this.signupDropdownContainer.nativeElement.contains(event.target)) {
      this.showSignupDropdown = false;
    }
  }
toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  closeDropdown() {
    this.showDropdown = false;
  }

 
  logout(): void {
    this.authService.logout();
    this.userEmail = '';
    this.userRole = '';
    this.unreadNotificationsCount = 0; // Reset count on logout
    this.router.navigate(['/login']);
  }

  // Vérifier si c'est un organisateur
  isOrganizer(): boolean {
    return this.userRole === 'ROLE_ORGANISATEUR'; // Exact match for role
  }

  // Vérifier si c'est un participant
  isParticipant(): boolean {
    return this.userRole === 'ROLE_PARTICIPANT'; // Exact match for role
  }
}
