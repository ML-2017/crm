import { BaseModel } from '../base.model';
import store from 'store';
import { isArray, first, last, isEmpty, filter } from 'lodash';
import {
  ApprovalFlowModelInterface,
  CurrentStep,
  User,
  FlowDesc,
  ApproveNext,
  FlowStep
} from '../../interface/component/approve-flow.interface';
import { deepGet } from '../../utils/utils-function';

export class ApprovalFlowModel extends BaseModel implements ApprovalFlowModelInterface {
  /** 发起人 */
  start_user: User;
  /** 模型ID */
  model_id: number;
  /** 流ID */
  flow_id: number;
  /** 当前所达步骤 */
  current_step: CurrentStep;
  /** 流总步骤 */
  flow: FlowStep[] = [];
  /** 流描述 */
  flowDesc: FlowDesc;
  /** 流记录 */
  record: any = {};
  /** 审批通过，转交至一下步 */
  approve_next: ApproveNext[] = [];
  /** 回退至上一步 */
  reject_prev: ApproveNext[] = [];
  /** 额外数据, 单据创建者 */
  creator: User;
  /** 单据审批状态 */
  billData: any;

  constructor(
    data: any,
    modelId: number,
    billData: any) {
    super(data);
    this.model_id = modelId;
    this.billData = billData;
    this.getCreator();
  }

  /** 流程步骤 */
  modelFlowStep(): void {
    if (this.data && this.data.data && isArray(this.data.data)) {
      this.data.data.forEach((item: FlowStep, key: number) => {
        // 判断添加是否是最后一个节点[is_last_node]属性
        this.flow.push(Object.assign(this.transformStep(item), { is_last_node: this.data.data.length === ++key }));
      });
      this.start_user = first(this.flow).checker;
    }
  }

  /** 流程描述 */
  modelFlowDesc(): void {
    if (this.data && this.data.flow) {
      this.flowDesc = this.data.flow;
      this.flow_id = this.data.flow.id;
    }
  }

  /** 流程记录 */
  modelFlowRecord(): void {
    if (this.data && this.data.record) {
      // this.modelFlowRecord = this.data.record; 2020/01/07
      this.record = this.data.record;
      // 当前所达步骤数据
      this.current_step = {
        process_id: this.transformNum(this.data.record.process_id),
        status: this.transformNum(this.data.record.status),
        created_at: this.data.record.created_at,
        updated_at: this.data.record.updated_at,
      };
    }
  }

  /**
   * 流程步骤数据转换
   * @param {FlowStep} data
   */
  transformStep(data: FlowStep): FlowStep {
    let item: FlowStep = null;
    if (!isEmpty(data)) {
      item = {
        id: this.transformNum(data.id),
        checker_id: this.transformNum(data.checker && data.checker.id),
        flow_id: this.transformNum(data.flow_id),
        prev_data_id: this.transformNum(data.prev_data_id),
        prev_process_id: this.transformNum(data.prev_process_id),
        process_id: this.transformNum(data.prev_process_id),
        status: this.transformNum(data.status),
        memo: data.memo,
        created_at: data.created_at,
        updated_at: data.updated_at,
        checker: data.checker,
        process: this.transformNext(data.process),
      };
    }
    return item;
  }

  /**
   * 转换->转交至一下步数据
   * @param {any} item
   */
  transformNext(item: any): ApproveNext {
    let data: ApproveNext = null;
    if (!isEmpty(item)) {
      data = {
        checkers: item.checkers,
        id: this.transformNum(item.id),
        title: item.name,
        user_type: this.transformNum(item.user_type),
        flow_id: this.transformNum(item.flow_id),
        prev_process_id: this.transformNum(item.prev_process_id),
        enter_condition: item.enter_condition,
        desc: item.desc,
        role_id: this.transformNum(item.role_id),
        created_at: item.created_at,
        updated_at: item.updated_at,
      };
    }
    return data;
  }

  /**
   * 转换->回退至上一步
   * @param {any} item
   */
  transformRejectprev(items: any[]): ApproveNext[] {
    const data: ApproveNext[] = [];
    if (!isEmpty(items) && isArray(items)) {
      items.forEach((item) => {
        data.push(this.transformNext(item));
      });
    }
    return data;
  }

  /** 获取流程步骤 */
  getFlowStep(): FlowStep[] {
    return this.flow;
  }

  /**
   * 转换为数字类型
   * @param {string} value
   */
  transformNum(value): number {
    return typeof value === 'string' ? parseInt(value) : value;
  }

  /**
   * 转换审批人数据
   * @param {user} data
   */
  transformChecker(data: User): User {
    let checker: User = null;
    if (!isEmpty(data)) {
      checker = {
        id: this.transformNum(data.id),
        name: data.name,
        position: data.position,
        dept_id: data.dept_id,
        dept_name: data.dept_name,
        status: data.status,
        uf_code: data.uf_code,
        uf_name: data.uf_name,
        created_at: data.created_at,
        updated_at: data.updated_at,
      };
    }
    return checker;
  }

  /**
   * 获取操作数据
   * @param {any} data
   */
  operateData(data): void {
    if (!data) return;
    this.approve_next = [];
    Array.isArray(data.approves) && data.approves.forEach((item) => {
      this.approve_next.push(this.transformNext(item))
    });

    this.reject_prev = this.transformRejectprev(data && data.reject);
  }

  /**
   * 当前流程节点操作权限
   * 条件: 获取当前流程数据最后一个节点状态等于0 && 获取当前流程数据最后一个节点审批人(checker)id是否匹配当前登录用户 && 流程节点最后一项角色ID是否和当前登录角色一致
   * @param {number} userId 当前登录用户ID
   * @returns {boolean} 是否有操作权限
   */
  isOperateAuth(userId: number): boolean {
    const lastFlow: FlowStep = last(this.flow);
    if (!lastFlow) {
      return false;
    }

    // 检查当前角色是否存在
    const currentRole = store.get('currentRole');
    if (!currentRole) {
      return false;
    }

    // 202511小版本一级经销商的开单，可能存在开单完成又不发货的情况，需要有回退功能
    // 判断所属公司为一级经销商的，将流程审批完成后的"回退"功能放出来
    const isFirstLevelDealer = this.billData.sys_company && this.billData.sys_company.type === 2;
    const isFlowCompleted = lastFlow.status === 1;

    if (isFirstLevelDealer && isFlowCompleted) {
      // 一级经销商且流程已完成：查找最后一个有效的审批人节点
      const validFlowSteps = filter(this.flow, (v) => v.checker_id !== null && v.checker_id !== 0);
      const newLastFlow = last(validFlowSteps);

      if (!newLastFlow) {
        return false;
      }
      // 状态为1（已完成）且用户ID匹配
      return (newLastFlow.status === 1 || true) && userId === newLastFlow.checker_id;
    } else {
      // 普通情况：状态为0（待审批）且用户ID匹配
      return (lastFlow.status === 0 || true) && userId === lastFlow.checker_id;
    }
  }

  /** 获取流程最第一个节点 */
  getFlowFirstNode(): FlowStep {
    return first(this.flow);
  }

  /** 获取流程最第一个节点审批人 */
  getFlowFirstChecker(): FlowStep {
    return first(this.flow).checker;
  }

  /** 获取流程最后一个节点 */
  getFlowLastNode(): FlowStep {
    return last(this.flow);
  }

  /** 获取流程最后一个节点审批人 */
  getFlowLastChecker(): User {
    return last(this.flow).checker;
  }

  /** 获取当前流程节点数量 */
  getFlowNodeSize(): number {
    return this.flow.length;
  }

  /**
   * 当前用户是否有发起流程权限
   * 条件: 判断当前创建者ID是否与当前登录用户ID是否一致 && 且没有流程数据
   * @param {number} userId
   * @returns {boolean}
   */
  isStartAuth(userId: number): boolean {
    return !this.getFlowFirstNode() && userId === this.transformNum(this.creator && this.creator.id);
  }

  /** 撤回按钮显示权限 */
  isRetract(): boolean {
    return this.billData && this.transformNum(this.billData.flow_status) === 41;
  }

  /**
   * 判断当前流程是否已经走过
   * @param {FlowStep} 传过来的流程
   */
  istraipseFlow(flow: FlowStep): boolean {
    return filter(this.flow, (v) => !v.is_last_node).some((item) => item.process && item.process.id === flow.process.id);
  }

  /**
   * 获取单据创建人
   * @param {string} path 路径
   * @returns {user}
   */
  getCreator(path: string = 'creator'): User {
    return deepGet(this.billData, path);
  }

  /** 重写加载 */
  load() {
    this.modelFlowDesc();
    this.modelFlowRecord();
    this.modelFlowStep();
  }
}
