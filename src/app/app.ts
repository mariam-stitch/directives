import { Component, input, signal } from '@angular/core';
import { Input } from './directives/input';
import { FormsModule } from '@angular/forms';
import { Click } from './directives/click';
import { Password } from './directives/password';
import { InputEvent } from './directives/input-event';
import { InputColor } from './directives/input-color';
import { Names } from "./components/names/names";
import { Dashboard } from "../dashboard/dashboard";

@Component({
  selector: 'app-root',
  imports: [Input, FormsModule, Click, Password, InputEvent, InputColor, Names, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directives');

  public search:string = "";

  public items:string[] = ["apple", "banana", "orange"];

  get filteredItems() {
    return this.items.filter(item =>
      item.toLowerCase().includes(this.search.toLowerCase())
    );
  }



  public role:string = "admin";



  public isVisible:boolean = false;

  toggle() {
    this.isVisible = !this.isVisible;
  }


  public item:string[] = ["apple", "banana", "orange"];

  public selectedItem:string | null = null;

  selectItem(item:string) {
    this.selectedItem = item;
  }
}
