import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { SFSchema, SFUISchema } from '@delon/form';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';

@Component({
  selector: 'app-settlement-apply-bgz-create-fhd-detail',
  templateUrl: './create-fhd-detail.component.html',
})
export class SettlementApplyBgzCreateFhdDetailComponent extends BaseForm implements OnInit {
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
        modalSize: 1000,
        scroll: {x: '1800px'},
        searchParam: 'keyword',
        checkboxTagPath: 'cinvname',
        filterName: 'cinvname',
        isShowQueryBtn: true,
        confirmQueryFruit: (item) => {
          let params = Object.assign({}, {apply_id: this.settementId, is_all: 1} , item);
          this._settlementApplyBgzService.dtlAdd(params).subscribe((res) => {
            if(res.code === 0) {
              this.modal.close(true);
              this._modalService.closeAll();
            }
          });
        },
        searchSchema: {
          properties: {
            keyword: {
              type: 'string',
              title: '关键字',
              ui: {placeholder: '销售申请单/客户简称/业务员'},
            },
            ddate_from: {
              type: 'string',
              title: '起始日期',
              ui: {widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD'},
            },
            ddate_to: {
              type: 'string',
              title: '截止日期',
              ui: {widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD'},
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
          },
          {
            title: '经办人',
            index: 'cstname',
            format: item => `<span class="blue pr-xs">${item.cstcode}</span>${item.cstname}`
          },
          {
            title: '开票日期',
            index: 'ddate',
          },
          {
            title: '核销日期',
            index: 'hx_time',
            format: item => this.formatDate(item.hx_time, 'YYYY-MM-DD'),
          },
          {
            title: '发货单号',
            index: 'cdlcode',
          },
          {
            title: '销售申请单号',
            index: 'sale_request_id',
          },
          {
            title: 'JSL',
            index: 'jsl',
            format: (item) => item.jsl ? '是' : '否',
          },
          {
            title: '客户简称',
            index: 'ccusname',
          },
          {
            title: '业务员',
            index: 'cpersonname',
          },
          {
            title: '销售部门',
            index: 'cdepname',
          },
          {
            title: '存货编码',
            index: 'cinvcode',
          },
          {
            title: '存货名称',
            index: 'cinvname',
          },
          {
            title: '规格型号',
            index: 'cinvstd',
          },
          {
            title: '合计金额',
            index: 'isum',
          },
          {
            title: '核销金额',
            index: 'hx_money',
          },
          {
            title: '数量',
            index: 'iquantity',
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
    private _injector: Injector,
    private modal: NzModalRef,
    private _modalService: NzModalService,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.ui.$fhd_ids.config.url = `/uf/sync/fhd/list_by_js_apply?deposit_id=${this.settementId}`;
  }

  save(value: any) {
    value = Object.assign(value, {apply_id: this.settementId});
    if(this.record.id > 0) {
      this._settlementApplyBgzService.dtlEdit(this.record.id, value).subscribe((res) => {
        if(res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._settlementApplyBgzService.dtlAdd(value).subscribe((res) => {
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
