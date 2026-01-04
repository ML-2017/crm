import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchemaEnumType } from '@delon/form';
import { NzMessageService } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SelectTableColumn } from '../../../../interface/component/select-table.interface';
import { BaseForm } from '../../../base-form';
import { SettleMentApplyDtlForm } from '../../../../interface/from.interface';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-settlement-apply-detailed-edit',
  templateUrl: './detailed-edit.component.html',
})
export class SettlementApplyDetailedEditComponent extends BaseForm implements OnInit {
  main: any = {};
  record: any = {};
  i: any;
  validateForm: FormGroup;
  /** 结算细单 */
  saleRecordDtl: any = null;
  /** 结算类别控件当前值 */
  jsTypeValue: number = null;
  /** JS类别选项 */
  jsTypeOption: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['SETTLEMENTDTL.JS_TYPE'];
  /** JS级别选项 */
  jsLevelOption: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['SETTLEMENTDTL.JS_LEVEL'];
  /** 发货方式选择项 */
  fhTypeData: any[] = this.cacheService.getNone('ddl')['SETTLEMENT.FH_TYPE'];
  /** 结算类型 折扣结算4 */
  settlementType: number = 4;
  saleColumn: SelectTableColumn[] = [
    { title: 'ID', index: 'id', type: 'radio' },
    { title: '名称', index: 'name' },
  ];

  /** 备案选择 */
  saleRecordConfig: selectModal = {
    url: null,
    modalSize: 1200,
    filterName: 'id',
    scroll: { x: '1700px' },
    columns: [
      {
        type: 'radio',
        title: '行号',
        index: 'id',
      },
      {
        title: '创建人',
        index: 'creator_name',
      },
      {
        title: '备案ID',
        index: 'sale_record_id',
      },
      {
        title: '终端',
        index: 'terminal_name',
      },
      {
        title: '货品',
        index: 'goods_name',
      },
      {
        title: '规格',
        index: 'goods_type',
      },
      {
        title: '出票价',
        index: 'ticket_price',
      },
      {
        title: '与客户JS价',
        index: 'deal_price',
      },
      {
        title: '价格差异原因',
        index: 'price_memo',
      },
      {
        title: '一级推广供价',
        index: 'price_1',
      },
      {
        title: '二级推广供价',
        index: 'price_2',
      },
      {
        title: '备注',
        index: 'memo',
      }
    ]
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _message: NzMessageService,
    private _settlementApplyService: SettlementApplyService,
    private fb: FormBuilder,
  ) {
    super(_injector);

    this.validateForm = this.fb.group({
      sale_record_dtl_id: [null, [Validators.required]], // 备案表选择

      js_type: [null, [Validators.required]], // 结算类别
      js_level: [null, [Validators.required]], // 结算级别

      fh_type: [null, [Validators.required]], // 发货方式
      fh_kd: [null, [Validators.required]], // 发货扣点

      cd_amount: [null, [Validators.required]], // 承兑金额
      cd_quantity: [null, [Validators.required]], // 承兑结算数量
      cd_kd: [null, [Validators.required]], // 承兑扣点

      dh_amount: [null, [Validators.required]], // 电汇金额
      dh_quantity: [null, [Validators.required]], // 电汇结算数量
      dh_kd: [0, [Validators.required]], // 电汇扣点

      fee_1: [0.0000], // 运费
      custom_fee_1: [1], // 自定义运费
      fee_2: [0.0000], // 送货上门费
      fee_3: [0.0000], // 快递费
      fee_4: [0.0000], // 库容费
    });
  }

  ngOnInit(): void {
    this.saleRecordConfig.url = `/sale_record/dtl/list_by_settlement_dtl?settlement_dtl_id=${this.record.id}`;
    if (this.record.id > 0) {
      this._settlementApplyService.dtlView(this.record.id).subscribe((res) => {
        const data = this.i = res.data;
        if (data.has_cd != 1) {
          this.removeFormItem(['cd_amount', 'cd_quantity', 'cd_kd']);
        }
        if (data.has_dh != 1) {
          this.removeFormItem(['dh_amount', 'dh_quantity', 'dh_kd']);
        }
        if (res.code === 0) {
          this.saleRecordDtl = data.sale_record_dtl;
          this.jsTypeValue = data.js_type;
          this.validateForm.patchValue({
            sale_record_dtl_id: this.deepGet(data, 'sale_record_dtl.id'),
            js_type: data.js_type,
            js_level: data.js_level,
            fh_type: data.fh_type,
            fh_kd: data.fh_kd,
            hk_type: data.hk_type,
            cd_amount: data.cd_amount,
            cd_quantity: data.cd_quantity,
            cd_kd: data.cd_kd,
            dh_amount: data.dh_amount,
            dh_quantity: data.dh_quantity,
            dh_kd: data.dh_kd,
            fee_1: data.fee_1,
            custom_fee_1: data.custom_fee_1,
            fee_2: data.fee_2,
            fee_3: data.fee_3,
            fee_4: data.fee_4,
          });
        }
      });
    }
  }

  // JS类别变更回调
  onJsTypeChange(event: number): void {
    if (this.record.id > 0 && this.i.is_new_discount == 1 && event == this.settlementType) {
      setTimeout(() => {
        this.validateForm.patchValue({ js_type: this.i.js_type });
      }, 100);
      this._message.error('25年10月1日之后的发货产生的医院预留票折，已采用新的票折，请选择正常结算！');
      return;
    }
  }
  /**
   * 删除表单项
   * @param {string[]} formKeys 需要删除的表单项key
   */
  removeFormItem(formKeys: string[]): void {
    formKeys.forEach((value) => {
      this.validateForm.removeControl(value);
    });
  }

  // 提交
  submitForm(value: SettleMentApplyDtlForm) {
    if (this.record.id > 0) {
      this._settlementApplyService.dtlEdit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  // 重置
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  close() {
    this.modal.destroy();
  }
}
