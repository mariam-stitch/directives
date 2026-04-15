import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  public role: "admin" | "user" | "guest" = "guest";

  public users:string[] = ["Mariami", "Tamari"];
}
