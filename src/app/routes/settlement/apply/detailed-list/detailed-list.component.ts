import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { SettlementApplyDtlAddForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-settlement-apply-detailed-list',
  templateUrl: './detailed-list.component.html',
})
export class SettlementApplyDetailedListComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 结算主单ID */
  settementId: number;

  schema: SFSchema = {
    properties: {
      fhd_ids: { type: 'string', title: '发货单选择' },
    },
    required: ['fhd_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $fhd_ids: {
      widget: 'select-modal',
      config: <selectModal>{
        url: null,
        modalSize: 1200,
        scroll: { x: '1800px' },
        searchParam: 'keyword',
        checkboxTagPath: 'cinvname',
        filterName: 'cinvname',
        resProcess: (data) => {
          data.forEach((item) => {
            item.disabled = item.message != ''
          });
          return data;
        },
        searchSchema: {
          properties: {
            keyword: {
              type: 'string',
              title: '关键字',
              ui: { placeholder: '销售申请单/客户简称/业务员' },
            },
            ddate_from: {
              type: 'string',
              title: '起始日期',
              ui: { widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD' },
            },
            ddate_to: {
              type: 'string',
              title: '截止日期',
              ui: { widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD' },
            }
          }
        },
        columns: [
          {
            type: 'checkbox',
            title: 'ID',
            index: 'id',
            fixed: 'left',
            width: '80px',
          },
          {
            title: '#',
            index: 'irowno',
            width: '20px',
          },
          {
            title: '经办人',
            index: 'cstname',
            width: '140px',
            format: item => `<span class="blue pr-xs">${item.cstcode}</span>${item.cstname}`
          },
          {
            title: '开票日期',
            index: 'ddate',
            width: '90px',
          },
          {
            title: '发货单号',
            index: 'cdlcode',
            width: '260px',
            format: item => {
              return `<div>${item.cdlcode}</div> <div class="red">${item.message}</div>`;
            },
          },
          {
            title: '销售申请单号',
            index: 'sale_request_id',
            width: '100px',
          },
          {
            title: 'JSL',
            index: 'jsl',
            width: '20px',
            format: (item) => item.jsl ? '是' : '否',
          },
          {
            title: '客户简称',
            index: 'ccusname',
            width: '160px',
          },
          {
            title: '业务员',
            index: 'cpersonname',
            width: '80px',
          },
          {
            title: '销售部门',
            index: 'cdepname',
            width: '110px',
          },
          {
            title: '存货编码',
            index: 'cinvcode',
            width: '90px',
          },
          {
            title: '存货名称',
            index: 'cinvname',
            width: '140px',
          },
          {
            title: '规格型号',
            index: 'cinvstd',
            width: '160px',
          },
          {
            title: '合计金额',
            index: 'isum',
            width: '80px',
          },
          {
            title: '核销金额',
            index: 'hx_money',
            width: '80px',
          },
          {
            title: '数量',
            index: 'iquantity',
            width: '80px',
          },
          {
            title: '1结(预)',
            index: 'js_total_1',
            fixed: 'right',
            width: '100px',
            format: item => `${item.js_total_1}(${item.js_yz_total_1})`,
          },
          {
            title: '2结(预)',
            index: 'js_total_2',
            fixed: 'right',
            format: item => `${item.js_total_2}(${item.js_yz_total_2})`,
            width: '100px',
          },
        ],
        showTags: [
          {
            title: '行号',
            index: 'irowno',
          },
          {
            title: '货品名称',
            index: 'cinvcode',
          },
          {
            title: '存货名称',
            index: 'cinvname',
          },
        ],
      }
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    public _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$fhd_ids.config.url = `/uf/sync/fhd/list_by_settlement?settlement_id=${this.settementId}`;
  }

  save(value: SettlementApplyDtlAddForm) {
    value = Object.assign({ settlement_id: this.settementId }, value);
    this._settlementApplyService.dtlAdd(value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
