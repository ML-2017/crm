import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BaseForm } from '../../../base-form';
import { GoodDgBatchCompanyForm } from '../../../../interface/from.interface';
import { goodsDataConfig, companyConfig } from '../../../../selects/index.select';
import { ModalHelper } from '@delon/theme';
import { NzMessageService } from 'ng-zorro-antd';
@Component({
  selector: 'app-basis-dept-goods-batch-business-white',
  templateUrl: './batch-business-white.component.html',
})
export class BasisGoodsInfoBatchBusinessWhiteComponent extends BaseForm implements OnInit {
  confirmModal?: NzModalRef; // For testing by now
  record: any = {};
  i: any;
  modalHelper: ModalHelper;

  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      goods_dept_id: { type: 'string', title: '部门信息' },
      goods_id: { type: 'string', title: '货品信息' },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['DEPT_GOODS.BUSINESS_CONTROL_TYPE'],
      },
      company_ids: { type: 'string', title: '商业配送公司' },
    },
    required: ['type', 'company_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 140,
      grid: { span: 24 },
    },
    $goods_dept_id: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门信息',
      asyncData: () => this._goodsService.goodsDeptOptions(),
    },
    $goods_id: {
      widget: 'select-modal',
      placeholder: '请选择货品信息',
      config: goodsDataConfig({ params: { disabled: 0 } }),
    },
    $type: {
      widget: 'radio',
      placeholder: '请选择类型',
    },
    $company_ids: {
      widget: 'select-modal',
      placeholder: '商业配送公司',
      config: companyConfig({ params: { disabled: 0, } }, 'checkbox'),
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _goodsService: GoodsService,
    private msg: NzMessageService
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 提交
   * @param {GoodDgBatchCompanyForm} value
   */
  save(value: GoodDgBatchCompanyForm) {
    this._goodsService.batchSetGoodDgCompany(value).subscribe((res) => {
      if (res.code === 0) {
        this.msg.success(`${res.msg}，更新了${res.data.count}条记录!`);
        this.modal.close(true);
      } else {
        this.msg.error(res.msg);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
