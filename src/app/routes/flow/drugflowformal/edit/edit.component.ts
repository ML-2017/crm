import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { regionExcision, mergeAttribute } from '../../../../utils/utils';
import { BaseForm } from '../../../base-form';
import { customerConfig, companyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-drugflowformal-edit',
  templateUrl: './edit.component.html',
})
export class FlowDrugflowformalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      sale_request_id: { type: 'string', title: '销售申请单' },
      customer_id: { type: 'string', title: '客户' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      delivery_date: { type: 'string', title: '配送日期' },
      terminal_name: { type: 'string', title: '终端名称' },
      goods_name: { type: 'string', title: '货品名称' },
      goods_type: { type: 'string', title: '货品规格' },
      goods_package: { type: 'string', title: '货品批号' },
      quantity: { type: 'number', title: '流向数量', minimum: 0 },
      goods_sale_price: { type: 'string', title: '货品销售单价' },
      uf_dl_code: { type: 'string', title: '发货单号' },
      cascader: { type: 'string', title: '省/市', enum: this.cacheService.getNone('city') },
      flow_type: { type: 'string', title: '流向', enum: this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'] },
      borrow_reason: { type: 'string', title: '借支原因' },
      return_date: { type: 'string', title: '归还日期' },
      calc_ygh_qty: { type: 'number', title: '已归还数量', minimum: 0 },
      calc_wgh_qty: { type: 'number', title: '未归还数量', minimum: 0 },
      memo: { type: 'string', title: '备注' },
    },
    required: [
      'sale_request_id', 
      'customer_id', 
      'delivery_company_id', 
      "goods_name", 
      "goods_type", 
      "goods_package", 
      "quantity", 
      "goods_sale_price", 
      "uf_dl_code", ],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $sale_request_id: { placeholder: '请填写销售申请单',
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请填写销售申请单',
      config: customerConfig({params: {favor: 1}, attr: 'customer'})
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({params: {disabled: 1}, attr: 'company'})
    },
    $delivery_date: {
      widget: 'date',
      placeholder: '请选择配送日期',
    },
    $terminal_name: {
      placeholder: '请填写终端名称',
    },
    $goods_name: {
      placeholder: '请填写货品名称',
    },
    $goods_type: {
      placeholder: '请填写货品规格',
    },
    $goods_package: {
      placeholder: '请填写货品批号',
    },
    $quantity: {
      placeholder: '请填写流向数量',
    },
    $goods_sale_price: {
      placeholder: '请填写货品销售单价',
    },
    $uf_dl_code: {
      placeholder: '请填写发货单号',
    },
    $cascader: {
      widget: 'cascader',
      placeholder: '请选择省/市'
    },
    $flow_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择流向',
    },
    $borrow_reason: {
      placeholder: '请填写借支原因',
    },
    $return_date: {
      widget: 'date',
      placeholder: '请选择归还日期',
    },
    $calc_ygh_qty: {
      placeholder: '请填写已归还数量',
    },
    $calc_wgh_qty: {
      placeholder: '请填写未归还数量',
    },
    $memo: {
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _drugFlowService: DrugFlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._drugFlowService.formalView(this.record.id).subscribe(res => {
      if(res.code === 0) {
        this.i = res.data;
        this.i = mergeAttribute(res.data, ['province_id', 'city_id'], 'cascader');
      }
    });
  }

  save(value: any) {
    value = this.filterAttribute(value);
    value = regionExcision(value, ['province_id','city_id']);
    if (this.record.id > 0) {
      this._drugFlowService.formalEdit(this.record.id, value).subscribe(res => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
