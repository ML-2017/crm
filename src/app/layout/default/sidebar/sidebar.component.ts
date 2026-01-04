import { Component, Inject, OnInit } from '@angular/core';
import { MenuService } from '@delon/theme';
import { Router } from '@angular/router';
import { DA_SERVICE_TOKEN, ITokenService } from '@delon/auth';

@Component({
  selector: 'layout-sidebar',
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit {
  constructor(
    private router: Router,
    public menuSrv: MenuService,
    @Inject(DA_SERVICE_TOKEN) private tokenService: ITokenService) {
  }

  ngOnInit(): void {}
}
