import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SalereqService } from '../../../../service/salereq.service';
import { stockAllocationForm } from '../../../../interface/from.interface';
import { goodsStockConfig } from '../../../../selects/index.select';
import { first } from 'lodash';

@Component({
  selector: 'app-marketing-underwriting-task-edit',
  templateUrl: './edit.component.html',
})
export class MarketingUnderwritingTaskEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      type: { type: 'string', title: '类型', enum: this.cacheService.getNone('ddl')['STOCK_ALLOCATION.TYPE'] },
      material_id: { type: 'string', title: '货品信息' },
      sys_company_id: { type: 'string', title: '所属公司', enum: this.cacheService.getNone('companies'), readOnly: true },
      storehouse_id: { type: 'string', title: '仓库编码', readOnly: true },
      batch_no: { type: 'string', title: '批号', readOnly: true },
      produced_at: { type: 'string', title: '生产日期', readOnly: true },
      validated_at: { type: 'string', title: '失效日期', readOnly: true },
      memo: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['type', 'material_id'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择职务',
    },
    $material_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsStockConfig({
        params: { disabled: 0 }, searchSchema: <SFUISchema>{
          properties: {
            goods_id: {
              type: 'string',
              title: '货品ID',
            },
            goods_name: {
              type: 'string',
              title: '货品名称',
            },
            goods_type: {
              type: 'string',
              title: '货品规格',
            }
          }
        }, attr: 'material'
      }, 'radio'),
      change: (item) => {
        if (this.sf) {
          this.sf.setValue('/batch_no', this.deepGet(first(item), 'vbatchcode'));
          this.sf.setValue('/produced_at', this.deepGet(first(item), 'dproducedate'));
          this.sf.setValue('/validated_at', this.deepGet(first(item), 'dvalidate'));
          this.sf.setValue('/sys_company_id', this.deepGet(first(item), 'organize.sys_company_id'));
          this.sf.setValue('/storehouse_id', this.deepGet(first(item), 'storehouse.id'));
        }
      },
    },
    $sys_company_id: {
      placeholder: '请选择所属公司',
      widget: 'select',
      allowClear: true,
    },
    $storehouse_id: {
      placeholder: '请填写仓库ID',
    },
    $batch_no: {
      placeholder: '请填写批号',
    },
    $produced_at: {
      widget: 'date',
      placeholder: '请选择生产日期',
    },
    $validated_at: {
      widget: 'date',
      placeholder: '请选择失效日期',
    },
    $memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {stockAllocationForm} value
   */
  save(value: stockAllocationForm) {
    this._salereqService.addStockAllocation(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
