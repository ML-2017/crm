import { Directive, ElementRef, Input, OnInit, Inject } from '@angular/core';
import store from 'store';
import { DA_SERVICE_TOKEN, TokenService } from '@delon/auth';

@Directive({
  selector: '[appImageHttp]'
})
export class ImageHttpDirective implements OnInit {
  @Input('appImageHttp') imagePath: string;
  constructor(
    private el: ElementRef,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService) {}

  ngOnInit(): void {
    const role = store.get('current_role') && store.get('current_role').id;
    const token = this.tokenService.get().token;
    if (!this.imagePath) return;
    this.el.nativeElement.src = `${this.imagePath}?Authorization=${token}&Current-Role=${role}`;
  }
}
