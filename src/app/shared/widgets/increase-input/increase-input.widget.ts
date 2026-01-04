import { Component, OnInit } from '@angular/core';
import { ControlWidget } from '@delon/form';

interface increaseInput {
  /** 值 */
  value: string;
}
@Component({
  selector: 'fs-increase-input-widget',
  templateUrl: './increase-input.widget.html',
  styleUrls: ['./increase-input.widget.less'],
})
export class IncreaseInputWidget extends ControlWidget implements OnInit {
  /* 用于注册小部件 KEY 值 */
  static readonly KEY = 'increase-input';

  // 组件所需要的参数，建议使用 `ngOnInit` 获取
  config: any;
  placeholder: string | string[];
  data: increaseInput[];

  ngOnInit(): void {
    this.config = this.ui.config || {};
    if (Array.isArray(this.formProperty.formData)) {
      this.data = this.formProperty.formData;
    }
    setTimeout(() => {
      if (this.value) {
        this.setValue(this.value.map(m => m.value));
      }
    }, 10);
  }

  // reset 可以更好的解决表单重置过程中所需要的新数据问题
  reset(value: {value: string}[]) {
    value = null;
  }

  change(value: string[]) {
    this.setValue(value);
    if (this.ui.change) this.ui.change(value);
  }
}
