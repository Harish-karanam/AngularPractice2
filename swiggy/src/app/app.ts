import { Component, NgZone, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {  //It belongs to the OnInit interface and is called once, right after Angular initializes a component’s data-bound properties.
     isLoggedIn = false;

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    // Check if user is logged in
    this.isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';

    // Listen for login events
    window.addEventListener('user-logged-in', () => {
      this.ngZone.run(() => {
        this.isLoggedIn = true;
      });
    });
  }

  logout() {
    sessionStorage.removeItem('loggedIn');
    this.isLoggedIn = false;
  }
}
