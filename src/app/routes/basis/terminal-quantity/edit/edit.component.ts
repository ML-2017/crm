import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { AchieService } from '../../../../service/achie.service';
import { BaseForm } from '../../../base-form';
import { batchSaleRecordConfigForm } from '../../../../interface/from.interface';
import { goodsClassSelectConfig } from '../../../../selects/index.select';
@Component({
  selector: 'app-basis-terminal-quantity-edit',
  templateUrl: './edit.component.html',
})
export class BasisTerminalQuantityEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      config_type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BATCH_SALE_RECORD_CONFIG_TYPE'],
        default: 1
      },
      goods_class_id: { type: 'string', title: '货品品类' },
      level_id: {
        type: 'string',
        title: '终端等级',
        enum: this.cacheService.getNone('ddl')['TERMINAL.LEVEL'],
      },
      add_rate: { type: 'number', title: '月均销量增长率', minimum: 0 },
      add_value: { type: 'number', title: '月均销量增长值', minimum: 0 },
      complete_condition: {
        type: 'string',
        title: '上量达成条件',
        default: 1,
        enum: [
          { label: '同时满足', value: 1 },
          { label: '任一满足', value: 2 },
        ],
      },
      memo: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: [
      'config_type',
      'goods_class_id',
      'level_id',
      'add_rate',
      'add_value',
      'complete_condition',
    ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 120,
      grid: { span: 24 },
    },
    $config_type: {
      placeholder: '请选择类型',
      widget: 'select',
      allowClear: true,
    },
    $goods_class_id: {
      widget: 'select-modal',
      placeholder: '请选择ERP货品信息',
      config: goodsClassSelectConfig({
        attr: 'goods_class',
      }),
    },
    $level_id: {
      placeholder: '请选择终端等级',
      widget: 'select',
      allowClear: true,
    },
    $add_rate: {
      placeholder: '请填写月均销量增长率',
      unit: '%',
      precision: 1,
    },
    $add_value: {
      placeholder: '请填写月均销量增长值',
      precision: 1,
    },
    $complete_condition: {
      widget: 'radio',
      placeholder: '请选择上量达成条件',
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
      placeholder: '请填写备注',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _achieService: AchieService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._achieService.batchSaleRecordConfigiew(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
    }
  }
  /**
   * 提交
   * @param {batchSaleRecordConfigForm} value
   */
  save(value: batchSaleRecordConfigForm) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._achieService.batchSaleRecordConfigEdit(this.record.id, value).subscribe(res => {
        this.modal.close(true);
      });
    } else {
      this._achieService.batchSaleRecordConfigAdd(value).subscribe(res => {
        this.modal.close(true);
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
