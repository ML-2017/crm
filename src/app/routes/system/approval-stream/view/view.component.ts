import { Component, OnInit, Injector } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { FlowService } from '../../../../service/flow.service';
import { getNestAttribute } from '../../../../utils/utils-function';
import { ApprovalStreamStepComponent } from '../step/step.component';

@Component({
  selector: 'app-approval-stream-view',
  templateUrl: './view.component.html',
  styleUrls: ['../approval.less'],
})
export class ApprovalStreamViewComponent extends ViewBasis implements OnInit {
  i: any;
  /** 流程步骤 */
  processes: any;
  record: any = {};
  nest: Function = getNestAttribute;
  /** 标题 */
  title: string = '查看';
  /** 基础 */
  basicColumns: any[] = [
    { title: 'ID', index: 'id' },
    { title: '标题', index: 'name' },
    { title: '描述', index: 'desc' },
    { title: '类', index: 'type' },
    { title: '建立时间', index: 'created_at' },
    { title: '更新时间', index: 'updated_at' },
  ];

  processesColumns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '步骤名', index: 'name' },
    { title: '步骤描述', index: 'desc' },
    { title: '上一步', index: 'prev_process_id', render: 'prev_process' },
    { title: '用户类型', index: 'user_type_name', render: 'user_type' },
    { title: '进入条件', index: 'enter_condition' },
    {
      title: '操作',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(ApprovalStreamStepComponent, { record, flow_id: this.record.id }, { size: 'md' }).subscribe(() => this.getFlowStep(this.record.id));
          },
        },
        {
          text: () => `<span class="red">删除</span>`,
          type: 'del',
          click: (record) => {
            this._flowService.removeProcess([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.getData(this.record.id);
              }
            });
          },
        }
      ]
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private _flowService: FlowService,
    private _injector: Injector,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }

  /** 
   * 获取数据
   * @param {number} id
   */
  getData(id: number): void {
    this._flowService.view(id).subscribe((res) => {
      this.i = res.data;
      this.getFlowStep(this.record.id);
    });
  }

  /** 
   * 获取流程步骤数据
   * @param {number} flow_id
   */
  getFlowStep(flow_id: number): void {
    this._flowService.getFlowProcessList({ flow_id }).subscribe((res) => {
      if (res.code === 0) {
        this.processes = res.data;
      }
    });
  }

  /** 添加流程步骤 */
  addStep(): void {
    this.modal.createStatic(ApprovalStreamStepComponent, { i: { id: 0 }, flow_id: this.record.id }, { size: 'md' }).subscribe(() => this.getFlowStep(this.record.id));
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    if (this.record.id > 0) {
      this.getData(this.record.id);
    }
  }
}
