import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from "@angular/common";

@Component({
  selector: 'app-names',
  imports: [FormsModule, NgFor],
  templateUrl: './names.html',
  styleUrl: './names.css',
})
export class Names {
  public MyName:string[] = ["mariami"];

  public newName:string = "";

  addName() {
    if (this.newName.trim()) {
      this.MyName.push(this.newName);
      this.newName = "";
    }
  }
}
