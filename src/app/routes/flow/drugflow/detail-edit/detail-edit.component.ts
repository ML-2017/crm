import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { map, filter } from 'rxjs/operators';
import { hospitalConfig, drugstoreConfig, goodsDataConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-drugflow-detail-edit',
  templateUrl: './detail-edit.component.html',
})
export class FlowDrugflowDetailEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      uf_dl_code: { type: 'string', title: '发货单号' },
      sale_request_id: { type: 'string', title: '销售申请单号' },
      return_date: { type: 'string', title: '归还日期',  },
      borrow_reason: { type: 'string', title: '借支原因' },
      goods_sale_price: { type: 'number', title: '货品销售单价', minimum: 0 },
      quantity: { type: 'number', title: '流向数量', minimum: 0 },
      goods_package: { type: 'string', title: '货品批号' },

      line: {type: 'string', title: '', default: '如果货品别名未匹配上，请手动选择货品，系统自动记录别名', ui: {widget: 'text'}},
      goods_name: { type: 'string', title: '导入货品名称' },
      goods_type: { type: 'string', title: '导入货品规格' },
      goods_id: { type: 'string', title: '货品' },

      line1: {type: 'string', title: '', default: '选择医院或药店终端;如果直接填写终端名称，则自动匹配', ui: {widget: 'text'}},
      hospital_id: { type: 'string', title: '医院' },
      drug_store_id: { type: 'string', title: '药店' },
      terminal_name: { type: 'string', title: '终端名称' },

      delivery_date: { type: 'string', title: '配送日期' },
      memo: { type: 'string', title: '备注' },
    },
    required: ['uf_dl_code', 'sale_request_id', 'goods_sale_price', 'quantity', 'goods_package'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 110,
      grid: { span: 24 },
    },
    $uf_dl_code: {
      placeholder: '请填写发货单号',
    },
    $sale_request_id: {
      placeholder: '请填写销售申请单号',
    },
    $return_date: {
      widget: 'date',
      placeholder: '请选择归还日期',
      hidden: true,
    },
    $borrow_reason: {
      widget: 'textarea',
      placeholder: '请填写借支原因',
      autosize: { minRows: 2, maxRows: 6 },
    },
    $goods_sale_price: {
      placeholder: '请填写货品销售单价',
    },
    $quantity: {
      placeholder: '请填写流向数量',
    },
    $goods_package: {
      placeholder: '请填写货品批号',
    },
    $goods_name_old: {
      placeholder: '请填写导入货品名称',
    },
    $goods_type_old: {
      placeholder: '请填写导入货品规格',
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品',
      config:  goodsDataConfig({params: {disabled: 1}, attr: 'goods'})
    },
    $hospital_id: {
      widget: 'select-modal',
      placeholder: '请选择医院',
      config: hospitalConfig({params: {disabled: 0}, attr: 'hospital'})
    },
    $drug_store_id: {
      widget: 'select-modal',
      placeholder: '请选择药店',
      config: drugstoreConfig({params: {disabled: 0},attr: 'drugstore'})
    },
    $terminal_name: {
      placeholder: '请填写终端名称',
    },
    $delivery_date: {
      widget: 'date',
      placeholder: '请选择配送日期',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    }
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
    this._drugFlowService.informalDtlView(this.record.id).subscribe(res => {
      if(res.code === 0) {
        this.i = res.data;
      }
    });
  }

  save(value: any) {
    // 因表单项配置了文本项作为分割提示, 则提交时需要delete多余属性
    delete value.line;
    delete value.line1;

    value = this.filterAttribute(value);
    if(this.record.id > 0) {
      this._drugFlowService.informalDtlEdit(this.record.id, value).subscribe(res => {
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
