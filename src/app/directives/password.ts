import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appPassword]',
})
export class Password {
  constructor(private el:ElementRef) {}

  @HostListener("input") 
  onInput() {
    const value:string=this.el.nativeElement.value;

    if(value.length < 6) {
      this.updateStyle("red");
    }else if(/\d/.test(value)) {
      this.updateStyle("blue");
    }else{
      this.updateStyle("green");
    }
  }

  private updateStyle(color:string) {
    this.el.nativeElement.style.border = `2px solid ${color}`;
    this.el.nativeElement.style.outline = "none";
  }
}
