import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appInputEvent]',
})
export class InputEvent {
  constructor(private el:ElementRef) {}

  @HostListener("input")
  Oninput() {
    const value:string = this.el.nativeElement.value;

    const cleanedValue = value.replace(/[^a-zA-Z0-9]/g, "");

    if (value !== cleanedValue) {
      this.el.nativeElement.value = cleanedValue;
    }
  }
}
