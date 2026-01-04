import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ApprovalStreamEditComponent } from '../edit/edit.component';
import { ApprovalStreamChangetComponent } from '../change/change.component';
import { FlowService } from '../../../../service/flow.service';
import { ApprovalStreamResetFlowComponent } from '../reset-flow/reset-flow.component';

@Component({
  selector: 'app-approval-stream-list',
  templateUrl: './list.component.html',
})
export class ApprovalStreamListComponent extends TableBasis implements OnInit {
  url: string = '/flow/list';
  selectedRows: STData[] = [];
  pageSizeOptions: Array<number> = [100, 200, 300, 400, 500];
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: '编号'
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', sort: { default: 'descend' }, index: 'id', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      click: (record: STData) => {
        this.router.navigate(['/system/approval-stream', record.id]);
      }
    },
    { title: '标题', index: 'name' },
    { title: '描述', index: 'desc' },
    { title: '建立时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      buttons: [
        {
          text: '编辑',
          type: 'modal',
          click: (record) => {
            this.modal.create(ApprovalStreamEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _flowService: FlowService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'execute') {
        this.st.reload();
      }
    });
  }

  add(): void {
    this.modal
      .createStatic(ApprovalStreamEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._flowService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 重置审批流 */
  resetFlow(): void {
    this.modal.createStatic(ApprovalStreamResetFlowComponent, {}, { size: 480 }).subscribe();
  }

  /** 变更办理人 */
  change(): void {
    let ids: number[] = this.getRowCheckIds();
    this.modal
      .createStatic(ApprovalStreamChangetComponent, { i: { id: 0 } }, { size: 800 })
      .subscribe(() => this.reload());
  }
}
