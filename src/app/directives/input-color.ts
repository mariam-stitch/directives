import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appInputColor]',
})
export class InputColor {
  constructor(private el:ElementRef) {}

  @HostListener("input")
  onInput() {
    const value:string = this.el.nativeElement.value;
    const length = value.length;

    if (length < 3) {
      this.updateStyle("red");
    }else if (length < 6) {
      this.updateStyle("orange");
    }else{
      this.updateStyle("green");
    }
  }

  private updateStyle(color:string) {
    this.el.nativeElement.style.border = `2px solid ${color}`;
    this.el.nativeElement.style.outline = "none";
  }
}
