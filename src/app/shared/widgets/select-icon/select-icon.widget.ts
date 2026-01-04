import { Component, OnInit } from '@angular/core';
import { ControlWidget } from '@delon/form';

@Component({
  selector: 'fs-select-icon',
  templateUrl: './select-icon.widget.html',
  styleUrls: ['./select-icon.widget.less'],
})
export class SelectIconWidget extends ControlWidget implements OnInit {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'select-icon';
  // 组件所需要的参数，建议使用 `ngOnInit` 获取
  config: any;

  ngOnInit(): void {
    this.config = this.ui.config || {};
  }

  // reset 可以更好的解决表单重置过程中所需要的新数据问题
  reset(value: string) {
    value = null;
    this.detectChanges();
  }

  change(value: string) {
    if (this.ui.change) this.ui.change(value);
    this.setValue(value);
  }
}
