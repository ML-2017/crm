import { Component, OnInit, OnChanges, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { ApproveNext, User, FlowStep } from '../../../interface/component/approve-flow.interface';
import { FlowCheckRun } from '../../../interface/from.interface';
import { FlowService } from '../../../service/flow.service';
import { SettingsService } from '@delon/theme';
import { NzModalService } from 'ng-zorro-antd';
import { last } from 'lodash';
import { ApprovalFlowModel } from '../../../models/flow/approval-flow.model';

@Component({
  selector: 'fs-approve-flow',
  templateUrl: './approve-flow.component.html',
  styleUrls: ['./approve-flow.component.less'],
  host: {
    '[class.approve-flow]': 'true',
  }
})

export class ApproveFlowComponent implements OnInit, OnChanges {
  /** 模型ID */
  @Input() modelId: number;
  /** 数据 */
  @Input() data: any;
  /** 回流数据 */
  @Input() isShow: any;
  /** 流程撤回成功 */
  @Output() retract = new EventEmitter<any>();
  /** 审批 */
  @Output() confirmChange = new EventEmitter<any>();
  /** 回退 */
  @Output() retreatChange = new EventEmitter<any>();
  /** 审批成功, check审批 | retreat回退 */
  @Output() flowCheckDone = new EventEmitter<'check' | 'retreat' | 'careOf'>();
  /** 审批流模型 */
  flowModel: ApprovalFlowModel;
  /** 加载状态 */
  loading: boolean;
  /** 审批意见 */
  message: string;
  /** 回退步骤数据 */
  retreatData: any;
  /** 操作权限 */
  isAclAuth: boolean;
  /** 检测当前登录用户是否模型创建者 */
  isCurrentUserAndModel: boolean;

  constructor(
    private flowService: FlowService,
    private _modalService: NzModalService,
    private _settingsService: SettingsService) { }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.data, 'data');
    // 实例化模型
    this.flowModel = new ApprovalFlowModel(this.data, this.modelId, this.data.billData);
    this.flowModel.load();
    // 判断当前登录用户是否有操作权限
    this.isAclAuth = this.flowModel.isOperateAuth(this._settingsService.user.id);
    // 判断当前登录用户是否有发起审批流权限
    this.isCurrentUserAndModel = this.flowModel.isStartAuth(this._settingsService.user.id);

    if (this.flowModel.start_user) {
      this.getOperateData();
    }
  }

  /**
   * 设置当步骤className
   * @param {FlowStep} 当前循环到的节点
   * @param {number} status 审批
   * @param {number} index 当前序号
   */
  setStepClass(item: FlowStep, status: number): string {
    let className = '';
    if (status === 0) {
      className = this.flowModel.istraipseFlow(item) && !item.is_last_node ? 'process traipse' : 'process';
    } else if (status === 1) {
      className = 'finish';
    } else if (status === 2) {
      className = 'retreat';
    }
    return className;
  }

  /** 获取操作数据 */
  getOperateData(): void {
    this.flowService.getFlowCheckNext({ flow_id: this.flowModel.flow_id, model_id: this.modelId }).subscribe((res) => {
      this.flowModel.operateData(res.data);
    });
  }

  /**
   * 回退流程
   * @param {ApproveNext} item
   * @param {user} checker
   */
  retreat(item: ApproveNext, checker: User): void {
    this._modalService.confirm({
      nzTitle: `确定回退至${item.title}吗!`,
      nzContent: this.flowModel.record.status == 1 ? `此流程已办结, 确定要回退至${item.title}吗？` : `此操作将会回退至${item.title}, 确定继续吗?`,
      nzBodyStyle: { padding: '20px' },
      nzOnOk: () => {
        const data: FlowCheckRun = {
          flow_id: item.flow_id,
          model_id: this.modelId,
          memo: this.message,
          type: 2,
          process_id: item.id,
          user_id: checker.id,
        };
        // 一级经销商回退接口
        // 202511小版本一级经销商的开单，可能存在开单完成又不发货的情况，需要有回退功能
        // 判断所属公司为一级经销商的，将流程审批完成后的"回退"功能放出来
        const lastFlow = last(this.flowModel.flow);
        const isFirstLevelDealerCompleted = lastFlow.flow_id === 4 && this.data.billData.sys_company && this.data.billData.sys_company.type === 2 && lastFlow.status === 1;
        const retreatService = isFirstLevelDealerCompleted
          ? this.flowService.flowFirstLevelDealerCheckRun(data)
          : this.flowService.flowCheckRun(data);

        retreatService.subscribe((res) => {
          if (res.code === 0) {
            this.flowCheckDone.emit('retreat');
          }
        });

      },
      nzOnCancel: () => { },
    });
  }

  /**
   * 提交到下一步审批
   * @param {ApproveNext} item
   * @param {user} checker
   */
  nextCheck(item: ApproveNext, checker: User): void {
    let contentMsg = ''
    if ((this.data.billData.fleeing_goods == '是' || this.data.billData.fleeing_goods) && this.data.billData._flow.process_name == '分单专员') {
      contentMsg = `该客户存在未处理完的窜货记录，此操作将会转交至 [<span class="blue">${item.title}</span>] , 确定继续吗?`
    } else {
      contentMsg = `此操作将会转交至 [<span class="blue">${item.title}</span>] , 确定继续吗?`
    }
    this._modalService.confirm({
      nzTitle: `确定转交到 [<span class="blue">${item.title}</span>] 吗!`,
      nzContent: contentMsg,
      nzBodyStyle: { padding: '20px' },
      nzOnOk: () => {
        const data: FlowCheckRun = {
          flow_id: item.flow_id,
          model_id: this.modelId,
          memo: this.message,
          type: 1,
          process_id: item.id,
          user_id: checker ? checker.id : null,
        };
        this.flowService.flowCheckRun(data).subscribe((res) => {
          if (res.code === 0) {
            if (this.data.data.length == 1) {
              this.flowCheckDone.emit('careOf');
            } else {
              this.flowCheckDone.emit('check');
            }

          }
        });
      },
      nzOnCancel: () => { },
    });
  }

  /**
   * 直接审批
   */
  check(): void {
    const data: FlowCheckRun = {
      flow_id: this.flowModel.flow_id,
      model_id: this.flowModel.model_id,
      memo: this.message,
      type: 1,
      process_id: null,
      user_id: this.flowModel.getFlowLastChecker().id,
    };
    this.flowService.flowCheckRun(data).subscribe((res) => {
      if (res.code === 0) {
        this.flowCheckDone.emit('check');
      }
    });
  }

  /**
   * ERP未接收撤回
   * @param {MouseEvent} event
   */
  ufRetract(event: MouseEvent): void {
    this.flowService.flowRetract(this.modelId).subscribe((res) => {
      if (res.code === 0) {
        this.retract.emit('retract');
      }
    });
  }
}
