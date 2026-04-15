import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appClick]',
})
export class Click {

  private active:boolean=false;

  constructor(private el:ElementRef) {}

 @HostListener("click")
  toggle() {
    this.active = !this.active;

    this.el.nativeElement.style.backgroundColor = this.active ? "yellow" : "";
  }
}
