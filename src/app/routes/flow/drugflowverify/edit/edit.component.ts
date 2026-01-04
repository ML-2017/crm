import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { DrugFlowVerifyForm } from '../../../../interface/from.interface';
import { customerConfig, goodsDataConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-drugflowverify-edit',
  templateUrl: './edit.component.html',
})
export class FlowDrugflowverifyEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      customer_id: { type: 'string', title: '客户' },
      goods_id: { type: 'string', title: '货品' },
      verify_date: { type: 'string', title: '核实日期' },
      verify_type: { type: 'string', title: '核实方式', enum: this.cacheService.getNone('ddl')['DRUG_FLOW_VERIFY.VERIFY_TYPE'] },
      terminal: { type: 'string', title: '终端名称' },
      retail_price: { type: 'number', title: '零售价格', minimum: 0 },
      lot_no: { type: 'string', title: '产品批号及箱号' },
      con_id: { type: 'string', title: '发货单号' },
      init_conc: { type: 'string', title: '初步定论', enum: this.cacheService.getNone('ddl')['DRUG_FLOW_VERIFY.INIT_CONC'] },
      memo: { type: 'string', title: '备注' },
    },
    required: ['customer_id', 'goods_id'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: customerConfig({params: {favor: 1}, attr: 'customer'})
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: goodsDataConfig({params: {disabled: 1}, attr: 'goods'})
    },
    $verify_date: {
      widget: 'date',
      placeholder: '请选择核实日期',
    },
    $verify_type: {
      widget: 'select',
      placeholder: '请选择核实方式',
      allowClear: true,
    },
    $terminal: {
      placeholder: '请填写终端名称',
    },
    $retail_price: {
      placeholder: '请填写零售价格',
    },
    $lot_no: {
      placeholder: '请填写产品批号及箱号',
    },
    $con_id: {
      placeholder: '发货单号',
    },
    $init_conc: {
      placeholder: '请选择',
      widget: 'select',
      allowClear: true,
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $upload: {
      widget: 'upload',
      action: '/upload',
      resReName: 'upload_id',
      type: 'select',
      multiple: true,
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _drugFlowVerify: DrugFlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._drugFlowVerify.view(this.record.id).subscribe(res => (this.i = res.data));
  }

  save(value: DrugFlowVerifyForm) {
    if (this.record.id > 0) {
      this._drugFlowVerify.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._drugFlowVerify.add(value).subscribe(res => {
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
