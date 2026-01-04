import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { of } from 'rxjs';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';

@Component({
  selector: 'app-deploy',
  templateUrl: './deploy.component.html',
})
export class DeployComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  saveName: '';
  schema: SFSchema = {
    properties: {
      zhekoue: { type: 'string', title: '折扣额Tips', default: 0 },
      zhekouedu: { type: 'number', title: '折扣额', minimum: 0, default: 0 },
      xsfw: { type: 'string', title: '销售范围' },
      jsfsqx: { type: 'string', title: '结算方式期限' },
      sfydsx: { type: 'string', title: '双方约定事项', default: '如双方发生争议，不能协商解决，任何一方可向甲方所在地法院提起诉讼' },
      wtr: { type: 'string', title: '委托人', default: '李竞雄' },
    },
    required: ['zhekouedu'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $zhekouedu: {
      placeholder: '请填写折扣额',
      visibleIf: {
        zhekoue: (value: any) => {
          return value === 1;
        },
      },
    },
    $zhekoue: {
      widget: 'radio',
      placeholder: '请选择是需要折扣额',
      asyncData: () => {
        return of([
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ]);
      },
    },
    $xsfw: {
      placeholder: '请填写销售范围',
    },
    $jsfsqx: {
      placeholder: '请填写结算方式期限',
    },
    $sfydsx: {
      placeholder: '请填写双方约定事项',
    },
    $wtr: {
      placeholder: '请填写委托人',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.total_discount > 0) {
      this.schema.properties.zhekoue.default = 1
      this.schema.properties.zhekouedu.default = this.record.total_discount
    }
  }

  save(value) {
    value = this.filterAttribute(value);
    if (value.zhekoue == 1) {
      if (value.zhekouedu <= 0) {
        this.msg.info('请输入折扣额度~');
        return;
      }
    }
    this.modal.close(value);
  }
  close() {
    this.modal.destroy();
  }
}
