import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../base-form';
import { FlowService } from '../../../service/flow.service';
import { terminalConfig, goodsDataConfig } from '../../../selects/index.select';
import { flowRecordUpdateForm } from '../../../interface/from.interface';

@Component({
  selector: 'app-flow-data-correction',
  templateUrl: './data-correction.component.html',
})
export class FlowDataCorrectionComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  terminal_name: string = '';
  new_terminal_name: string = '';
  goods_name: string = '';
  new_goods_name: string = '';
  goods_spec: string = '';
  new_goods_spec: string = '';
  schema: SFSchema = {
    properties: {
      terminal_id: { type: 'string', title: '终端ID' },
      terminal_name: { type: 'string', title: '终端名称' },
      goods_id: { type: 'string', title: '货品ID' },
      goods_name: { type: 'string', title: '货品名称' },
      goods_spec: { type: 'string', title: '货品规格' },
      goods_batch: { type: 'string', title: '货品批号' },
      sale_date: { type: 'string', title: '销售日期' },
      sale_price: { type: 'string', title: '销售单价' },
      sale_number: { type: 'string', title: '销售数量' },
      sale_total_price: { type: 'string', title: '销售金额' },
      sale_request_id: { type: 'string', title: '销售申请单号' },
      goods_unit: { type: 'string', title: '货品单位' },
      manufacturer: { type: 'string', title: '生产厂家' },
      product_date: { type: 'string', title: '生产日期' },
      operators: { type: 'string', title: '业务员' },
      due_date: { type: 'string', title: '有效期' },
      mark: { type: 'string', title: '备注' },
    },
    required: [
      'terminal_id',
      'terminal_name',
      'goods_id',
      'goods_name',
      'goods_spec',
      'goods_batch',
      'sale_date',
      'sale_price',
      'sale_number',
      'sale_total_price'
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $terminal_id: {
      widget: 'select-modal',
      placeholder: '请选择终端',
      config: terminalConfig({ attr: 'terminal' }),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/terminal_name', first.name);
          this.new_terminal_name = first.name;
        }
      }
    },
    $terminal_name: {
      widget: 'custom',
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config: goodsDataConfig({ params: { disabled: 0 }, attr: 'goods' }),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/goods_name', first.name);
          this.sf.setValue('/goods_spec', first.type);
          this.new_goods_name = first.name;
          this.new_goods_spec = first.type;
        }
      }
    },
    $goods_name: {
      widget: 'custom',
    },
    $goods_spec: {
      widget: 'custom',
    },
    $goods_batch: {
      placeholder: '请填写货品批号',
    },
    $sale_date: {
      widget: 'date',
      placeholder: '请选择销售日期',
    },
    $sale_price: {
      placeholder: '请填写销售单价',
      change: (value) => {
        if (this.sf) {
          const saleNumber = this.sf.getValue('/sale_number');
          const totalPrice = (value * saleNumber).toFixed(2); // 四舍五入到两位小数
          this.sf.setValue('/sale_total_price', totalPrice);
        }
      }
    },
    $sale_number: {
      placeholder: '请填写销售数量',
      change: (value) => {
        if (this.sf) {
          const salePrice = this.sf.getValue('/sale_price');
          const totalPrice = (value * salePrice).toFixed(2); // 四舍五入到两位小数
          this.sf.setValue('/sale_total_price', totalPrice);
        }
      }
    },
    $sale_total_price: {
      placeholder: '请填写销售金额',
    },
    $sale_request_id: {
      placeholder: '请填写销售申请单号',
    },
    $goods_unit: {
      placeholder: '请填写货品单位',
    },
    $manufacturer: {
      placeholder: '请填写生产厂家',
    },
    $product_date: {
      widget: 'date',
      placeholder: '请选择生产日期',
    },
    $operators: {
      placeholder: '请填写业务员',
    },
    $due_date: {
      widget: 'date',
      placeholder: '请选择有效期',
    },
    $mark: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.i = {
      id: 0,
      terminal_name: this.record.terminal_name,
      goods_name: this.record.goods_name,
      goods_spec: this.record.goods_spec,
      goods_batch: this.record.goods_batch,
      sale_date: this.record.sale_date ? this.record.sale_date : null,
      sale_price: this.record.sale_price,
      sale_number: this.record.sale_number,
      sale_total_price: this.record.sale_total_price,
      sale_request_id: this.record.sale_request_no,
      goods_unit: this.record.goods_unit,
      manufacturer: this.record.manufacturer,
      product_date: this.record.product_date ? this.record.product_date : null,
      operators: this.record.customer_name,
      due_date: this.record.due_date ? this.record.due_date : null,
      mark: this.record.mark,
    };
    if (this.record.step_3_status != 2) {
      this.i.terminal_id = this.record.terminal_id;
      this.i.terminal = {
        id: this.record.terminal_id,
        name: this.record.terminal_name,
      };
    }
    if (this.record.step_1_status != 2) {
      this.i.goods_id = this.record.goods_id;
      this.i.goods = {
        id: this.record.goods_id,
        name: this.record.goods_name,
        type: this.record.goods_spec,
      };
    }
    this.terminal_name = this.record.terminal_name;
    this.new_terminal_name = this.record.terminal_name;
    this.goods_name = this.record.goods_name;
    this.new_goods_name = this.record.goods_name;
    this.goods_spec = this.record.goods_spec;
    this.new_goods_spec = this.record.goods_spec;
  }

  /**
   * 提交
   * @param {flowRecordUpdateForm} value
   */
  save(value: flowRecordUpdateForm) {
    this._flowService.updateFlowRecord(this.record.id, value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
