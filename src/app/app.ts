import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet, RouterLinkWithHref, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterModule, RouterOutlet, RouterLinkWithHref, FormsModule],
  template: `

  <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" routerLink="/">Newsletter</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" routerLink="/">Home</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" routerLink="/product-list">Product Management</a>
        </li>
         <li class="nav-item">
          <a class="nav-link active" aria-current="page" routerLink="/order">Order Management</a>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <!-- <button class="btn btn-outline-success" *ngIf="!isAuth" type="submit" routerLink="/login">Login</button> -->
        <!-- <span class="btn btn-outline-danger ms-2" (click)="logout()" *ngIf="isAuth">Welcome {{userName}} (Logout)</span> -->
      </form>
    </div>
  </div>
</nav>
  <router-outlet></router-outlet> `,
})


export class App {
  protected readonly title = signal('frontend');
}
