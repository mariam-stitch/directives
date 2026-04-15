import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appInput]',
})
export class Input {
  constructor(private el:ElementRef) {}

  @HostListener("input")
  onInput() {
    const value:string=this.el.nativeElement.value;

    if(value.length == 0) {
      this.el.nativeElement.style.border = "2px solid gray";
    }else if (value.length < 5) {
      this.el.nativeElement.style.border = "2px solid red";
      this.el.nativeElement.style.outline = "none"
    }else{
      this.el.nativeElement.style.border = "2px solid green";
      this.el.nativeElement.style.outline = "none"
    }
  }
}
