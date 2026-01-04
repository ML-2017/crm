import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { RegionService } from '../../../../service/region.service';
import { BaseForm } from '../../../base-form';
import { isEmpty, first } from 'lodash';
import { regionExcision, mergeAttribute } from '../../../../utils/utils';
import { customerConfig, companyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-drugflow-edit',
  templateUrl: './edit.component.html',
})
export class FlowDrugflowEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      customer_id: { type: 'string', title: '客户' },
      delivery_company_id: { type: 'string', title: '配送公司' },
      cascader: { type: 'string', title: '省/市', enum: this.cacheService.getNone('city') },
      flow_type: { type: 'string', title: '流向', enum: (this.cacheService.getNone('ddl')['DRUGFLOW.FLOW_TYPE'].filter(v => v.value != 1)) },
      memo: { type: 'string', title: '备注' },
    },
    required: ['customer_id', 'delivery_company_id', 'cascader', 'flow_type'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $customer_id: {
      widget: 'select-modal',
      config: customerConfig({params: {favor: 1}, attr: 'customer'}),
      change: (item) => {
        if(!isEmpty(item)) {
          this.sf.setValue('/cascader', [first(item).province_id, first(item).city_id]);
        }
      }
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择配送公司',
      config: companyConfig({params: {disabled: 1}, attr: 'company'})
    },
    $cascader: {
      widget: 'cascader',
      placeholder: '请选择省/市',
      showSearch: true,
      allowClear: true,
      asyncData: () => this._region.getCityCascadeOptions(),
    },
    $flow_type: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择流向类型',
    },
    $memo: {
      widget: 'textarea',
      placeholder: '请填写备注',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _region: RegionService,
    private _injector: Injector,
    private _drugFlowService: DrugFlowService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0)
    this._drugFlowService.informalView(this.record.id).subscribe(res => {
      if(res.code === 0) {
        this.i = res.data;
        this.i = mergeAttribute(res.data, ['province_id', 'city_id'], 'cascader');
      }
    });
  }

  /**
   * 保存
   * @param {any} value 
   */
  save(value: any) {
    value = this.filterAttribute(value);
    value = regionExcision(value, ['province_id','city_id']);
    if(this.record.id > 0) {
      this._drugFlowService.informalEdit(this.record.id, value).subscribe(res => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._drugFlowService.informalAdd(value).subscribe(res => {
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
