import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { AchieService } from '../../../../service/achie.service';
import { year } from '../../../../utils/utils-function';
import { customerConfig, goodsDataConfig, terminalConfig } from '../../../../selects/index.select';
import { targetTerminalForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-achie-target-terminal-edit',
  templateUrl: './edit.component.html',
})
export class AchieTargetTerminalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      year: { type: 'string', title: '年度', enum: year().map(m => ({ label: `${m}年`, value: m })), default: new Date().getFullYear() },
      province_id: { type: 'string', title: '省区', enum: this.cacheService.getNone('province'), },
      sales_reps: { type: 'string', title: '销售代表' },
      customer_id: { type: 'string', title: '业务员' },
      goods_id: { type: 'string', title: '产品和规格' },
      terminal_id: { type: 'string', title: '终端' },
    },
    required: [
      'year',
      'province_id',
      'customer_id',
      'goods_id',
      'terminal_id',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $year: {
      widget: 'select',
      placeholder: '请选择年度',
      allowClear: true,
    },
    $province_id: {
      widget: 'select',
      placeholder: '请选择省区',
      allowClear: true,
    },
    $sales_reps: {
      placeholder: '请填写销售代表',
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择业务员',
      config: customerConfig({ attr: 'customer', params: { favor: 1 } }),
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择产品和规格',
      config: goodsDataConfig({ attr: 'goods' }),
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig({
        attr: 'terminal', params: {}, searchSchema: <SFUISchema>{
          properties: {
            name: {
              type: 'string',
              title: '终端名称',
            },
            type_id: {
              type: 'string',
              title: '终端大类',
              enum: this.cacheService.getNone('ddl')['INDUSTRY.TYPE'],
              ui: { widget: 'select', placeholder: '请选择终端大类', allowClear: true, width: 210 }
            },
            property_id: {
              type: 'string',
              title: '终端性质',
              enum: this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'],
              ui: { widget: 'select', placeholder: '请选择终端性质', allowClear: true, width: 210 }
            },
            level_id: {
              type: 'string',
              title: '终端等级',
              enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
              ui: { widget: 'select', placeholder: '请选择终端等级', allowClear: true, width: 210 }
            },
            category_id: {
              type: 'string',
              title: '终端小类',
              enum: this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'],
              ui: { widget: 'select', placeholder: '请选择终端小类', allowClear: true, width: 210 }
            },
            'region[]': {
              type: 'number',
              title: '省市区',
              enum: this.cacheService.getNone('district'),
              ui: {
                placeholder: '请选择省市区',
                widget: 'cascader',
                changeOnSelect: true,
                showSearch: true,
                allowClear: true,
              },
            }
          }
        }
      }),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public achieService: AchieService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.achieService.viewTargetTerminal(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }

  save(value: targetTerminalForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this.achieService.editTargetTerminal(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this.achieService.addTargetTerminal(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
