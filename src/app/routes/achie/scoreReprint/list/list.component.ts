import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { AchieService } from 'app/service/achie.service';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { TableBasis } from '../../../table-basis';
import { AchieScoreReprintEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-achie-score-rprint',
  templateUrl: './list.component.html',
})
export class AchieScoreReprintListComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/fhd/score/list';

  exportUrl: string = '/uf/sync/fhd/score/export';

  tplModal: NzModalRef;

  searchSchema: SFSchema = {
    properties: {
      fhd_id: {
        title: '发货单号',
        type: 'string',
      },
      sale_request_id: {
        title: '销售申请号',
        type: 'string',
      },
      cstname: {
        title: '区域经理',
        type: 'string',
      },
      ccusname: {
        title: '配送公司',
        type: 'string',
      },
      cpersonname: {
        title: '业务员',
        type: 'string',
      },
      cinvname: {
        title: '品名',
        type: 'string',
      },
      cbatch: {
        title: '批号',
        type: 'string',
      },
    }
  }

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px' },
    { title: '所属月份', index: 'month' },
    { title: '发货单号', index: 'fhd_id' },
    { title: '销售申请号', index: 'fhd.sale_request_id' },
    { title: '发货日期', index: 'fhd.ddate' },
    { title: '区域经理', index: 'fhd.cstname' },
    { title: '配送公司', index: 'fhd.ccusname' },
    { title: '销售部门', index: 'fhd.cdepname' },
    { title: '业务员', index: 'fhd.cpersonname' },
    { title: '品名', index: 'fhd.cinvname' },
    { title: '规格', index: 'fhd.cinvstd' },
    { title: '批号', index: 'fhd.cbatch' },
    { title: '发货数量', index: 'fhd.iquantity' },
    { title: '销售单价', index: 'fhd.itaxunitprice' },
    { title: '销售金额', index: 'saleAmount' },
    { title: 'JS价', index: 'fhd.deal_price' },
    { title: '推广供价', index: 'tg_price' },
    { title: '补扣分值', index: 'score' },
    { title: '责任人', index: 'liable_user.name' },
    { title: '调整人', index: 'creator.name' },
    { title: '调整时间', index: 'created_at' },
    { title: '描述', index: 'desc' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal
              .createStatic(AchieScoreReprintEditComponent, { record }, { size: 800 })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          text: '删除',
          click: (record) => {
            this._achieService.removeFhdScore([record.id]).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          }
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _achieService: AchieService,
    private modalService: NzModalService) {
    super(_injector);
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._achieService.removeFhdScore(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  ngOnInit(): void { }

  /** 关闭弹窗 */
  closeTplModal(): void {
    this.tplModal && this.tplModal.close();
  }
}
