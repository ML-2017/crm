import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { FlowService } from '../../../../service/flow.service';
import { FlowAliasGoodsSpec } from '../../../../interface/from.interface';
import { goodsDataConfig, aliasCompanyConfig } from '../../../../selects/index.select';

@Component({
  selector: 'app-flow-product-spec-edit',
  templateUrl: './edit.component.html',
})
export class FlowProductSpecEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      goods_id: { type: 'string', title: '产品标准名'},
      goods_spec: { type: 'string', title: '产品标准规格' },
      goods_alias: { type: 'string', title: '产品别名' },
      spec_alias: { type: 'string', title: '产品别名规格' },
      delivery_company_id: { type: 'string', title: '商业公司' },
      company_uf_code: { type: 'string', title: '商业公司编码' },
    },
    required: [
      'goods_id',
      'goods_alias',
      'spec_alias',
    ],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择产品标准名',
      config: goodsDataConfig({params: {disabled: 0}, attr: 'goods'}),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/goods_spec', first.type);
        }
      }
    },
    $goods_spec: {
      placeholder: '请填写产品标准规格',
    },
    $goods_alias: {
      placeholder: '请填写产品别名',
    },
    $spec_alias: {
      placeholder: '请填写产品别名规格',
    },
    $delivery_company_id: {
      widget: 'select-modal',
      placeholder: '请选择商业公司',
      config: aliasCompanyConfig({params: {is_valid: 1}, attr: 'company'}),
      change: (item) => {
        const first = item && item[0];
        if (this.sf) {
          this.sf.setValue('/company_uf_code', first.code || first.uf_code);
        }
      }
    },
    $company_uf_code: {
      placeholder: '请填写商业公司编码',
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
    if (this.record.id > 0) {
      this._flowService.viewAliasGoodsSpec(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
        }
      });
      this.readOnlys = ['goods_id', 'goods_spec', 'company_uf_code', 'delivery_company_id'];
    } else {
      this.readOnlys = ['goods_spec', 'company_uf_code'];
    }
    this.setFromReadOnlys(this.schema);
  }

  /**
   * 提交
   * @param {FlowAliasGoodsSpec} value
   */
  save(value: FlowAliasGoodsSpec) {
    if (this.record.id > 0) {
      this._flowService.editAliasGoodsSpec(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._flowService.addAliasGoodsSpec(value).subscribe((res) => {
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
