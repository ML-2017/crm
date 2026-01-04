import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { ImportFileComponent } from '@shared/components/import-file/import-file.component';
import { AchieService } from 'app/service/achie.service';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { TableBasis } from '../../../table-basis';
import { AchieScoreTranslationEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-achie-edit-edit',
  templateUrl: './list.component.html',
})
export class AchieScoreTranslationListComponent extends TableBasis implements OnInit {
  url: string = '/uf/sync/fhd/score/adjust/list';

  tplModal: NzModalRef;

  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        title: '手写单号',
        type: 'string',
      },
      sale_request_name: {
        title: '开单人',
        type: 'string',
      },
      transfer_user_name: {
        title: '划入开单人',
        type: 'string',
      },
      cinvname: {
        title: '产品名称',
        type: 'string',
      },
      cpersonname: {
        title: '客户',
        type: 'string',
      },
      ccusname: {
        title: '商业公司',
        type: 'string',
      },
    }
  }

  columns: STColumn[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px' },
    { title: '发货日期', index: 'ddate' },
    { title: '手写单号', index: 'sale_request_id' },
    { title: '开单人', index: 'sale_request_name' },
    { title: '产品名称', index: 'cinvname' },
    { title: '规格', index: 'cinvstd' },
    { title: '客户', index: 'cpersonname' },
    { title: '商业公司', index: 'ccusname' },
    { title: '件数', index: 'iquantity_piece' },
    { title: '实际供价', index: 'deal_pirce' },
    { title: '实际分值', index: 'actual_score' },
    { title: '是否是开单人考核', index: 'is_check_text' },
    { title: '划出件数', index: 'transfer_num' },
    { title: '划出分值', index: 'transfer_score' },
    { title: '划入开单人', index: 'transfer_user_name' },
    { title: '是否划入开单人', index: 'is_transfer_text' },
    { title: '备注', index: 'desc' },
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
              .createStatic(AchieScoreTranslationEditComponent, { record }, { size: 800 })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          text: '删除',
          click: (record) => {
            this._achieService.removeFhdScoreAdjust(record.id).subscribe(res => {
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

  ngOnInit(): void { }


  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '分值平调',
        tempUrl: '/uf/sync/fhd/score/adjust/import_tpl',
        fileName: '分值平调模板',
        url: '/uf/sync/fhd/score/adjust/import'
      }, { size: 'sm' }).subscribe(() => {
        this.closeTplModal();
        this.reload()
      });
  }
  /** 新增 */
  addSetting(): void {
    this.modal
      .createStatic(AchieScoreTranslationEditComponent, { i: { id: 0 } }, { size: 800 })
      .subscribe(() => {
        this.st.reload();
      });
  }

  /** 关闭弹窗 */
  closeTplModal(): void {
    this.tplModal && this.tplModal.close();
  }
}
