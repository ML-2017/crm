/**
 * 审批流程接口定义
 */
export interface Flows {
    /** 流程发起人 */
    initiator: User;
    /** 模型创建人 */
    modelCreatorId: number;
    /** 流程步骤 */
    flow: Flow[];
    /** 单据创建者 */
    creator?: User;
    /** 单据模型ID */
    model_id: number;
}

export interface Flow {
    /** 流程审批人 */
    checker: User;
    /** 开始时间 */
    start_date: string;
    /** 审批步骤 */
    step: Step;
    /** 结束时间 */
    end_date: string;
    /** 审批状态: 0待审; 1审批同意; 2审批驳回 */
    status: 0 | 1 | 2;
    /** 审批意见 */
    desc?: any;
}

export interface User {
    /** ID */
    id?: number;
    /** 姓名 */
    name: string;
    /** 职位 */
    position?: string;
    /** 部门ID */
    dept_id?: number;
    /** 所属部门 */
    dept_name?: string;
    /** 审批状态 */
    status?: number;
    /** 用户编码 */
    uf_code?: string;
    /** 用户名称 */
    uf_name?: string;
    /** 创建日期 */
    created_at?: string;
    /** 更新日期 */
    updated_at?: string;
}

export interface Step {
    /** ID */
    id: number;
    /** 标题 */
    title: string;
    /** 用户类型ID */
    user_type_id: number;
    /** 用户类型 */
    user_type_name: string;
    /** 描述 */
    desc?: string;
}

/** 审批流程接口 */
export interface ApprovalFlowModelInterface {
    /** 流程步骤 */
    modelFlowStep: (data: any) => void;
    /** 流程描述 */
    modelFlowDesc: (data: any) => void;
    /** 流程记录 */
    modelFlowRecord: (data: any) => void;
}

/** 流程步接口骤 */
export interface DefaultStep {
    /** ID */
    id?: number;
    /** 标题 */
    title: string;
    /** 上一个步骤ID */
    prev_process_id?: number;
    /** 用户类型ID */
    user_type?: number;
    /** 用户类型显示值 */
    user_type_name?: string;
    /** 指定用户 */
    user?: any[];
    /** 进入条件 */
    enter_condition?: any;
    /** 此步骤描述 */
    desc?: string;
    /** 模型ID */
    flow_id?: number;
    /** 创建日期 */
    created_at?: string;
    /** 更新日期 */
    updated_at?: string;
}

/** 流描述 */
export interface FlowDesc {
    /** ID */
    id?: number;
    /** 标题 */
    title: string;
    /** 描述 */
    desc?: string;
}

/** 当前所达步骤 */
export interface CurrentStep {
    /** 所达步骤ID */
    process_id: number;
    /** 所达步骤状态 */
    status: number;
    /** 创建日期 */
    created_at?: string;
    /** 更新日期 */
    updated_at?: string;
}

/** 步骤 */
export interface Process {
    /** ID */
    id?: number;
    /** 标题 */
    title: string;
    /** 上一个步骤ID */
    prev_process_id?: number;
    /** 角色 */
    role_id?: number;
    /** 进入条件 */
    enter_condition?: any;
    /** 此步骤描述 */
    desc?: string;
    /** 模型ID */
    flow_id?: number;
    /** 用户类型 */
    user_type?: number;
    /** 创建日期 */
    created_at?: string;
    /** 更新日期 */
    updated_at?: string;
    /** 审批人 */
    checkers?: User[];
}

/** 审批通过，转交至一下步 */
export interface ApproveNext extends Process {}


/** 步骤流 */
export interface FlowStep {
    /** ID */
    id?: number;
    /** 审批者ID */
    checker_id?: number;
    /** 流模型ID */
    flow_id?: number;
    /** 上一步骤数据ID */
    prev_data_id?: number;
    /** 上一步骤ID */
    prev_process_id?: number;
    /** 此步骤ID */
    process_id?: number;
    /** 状态 */
    status?: number;
    /** 备注 */
    memo?: string;
    /** 是否是最后一个节点 */
    is_last_node?: boolean;
    /** 创建日期 */
    created_at?: string;
    /** 更新日期 */
    updated_at?: string;
    /** 审批人 */
    checker?: User;
    /** 步骤 */
    process?: Process;
}
