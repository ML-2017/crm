import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'layout-passport',
  templateUrl: './passport.component.html',
  styleUrls: ['./passport.component.less'],
})
export class LayoutPassportComponent implements OnInit {
  date: Date = new Date;
  links = [];

  ngOnInit(): void {}

  // 此代码为window应用
  get getMacAddress(): string {
    return window['bjxCrmMacAddress'];
  }
}
