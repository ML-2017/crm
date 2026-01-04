import { Component, OnInit } from '@angular/core';
import { ControlWidget } from '@delon/form';

@Component({
  selector: 'fs-select-modal',
  templateUrl: './password-show.widget.html',
  styleUrls: ['./password-show.widget.less'],
})
export class PasswordShowWidget extends ControlWidget implements OnInit {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'password-show';
  type: string = 'password';
  isShow: boolean;
  currentValue: string;

  // 组件所需要的参数，建议使用 `ngOnInit` 获取
  config: any;
  placeholder: string | string[];

  ngOnInit(): void {
    this.config = this.ui.config || {};
  }

  // reset 可以更好的解决表单重置过程中所需要的新数据问题
  reset(value: string) {
    this.currentValue = '';
  }

  show() {
    this.isShow = !this.isShow;
    this.type = this.isShow ? 'text' : 'password';
  }

  onInput() {
    this.change(this.value);
  }

  change(value: string) {
    if (this.ui.change) this.ui.change(value);
    this.setValue(this.currentValue);
  }
}
