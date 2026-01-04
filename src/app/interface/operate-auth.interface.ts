/** 操作权限 */
export interface OperateAuth {
    /** 删除 */
    delete: boolean;
    /** 承兑|电汇认款审批 */
    verify: boolean;
    /** 承兑|电汇认款弃审 */
    cancel_verify: boolean;
    /** 结算|关联流向 */
    set_drug_flow: boolean;
    /** 结算|关联备案表 */
    set_sale_record: boolean;
    /** 结算|关联协议 */
    set_agreement: boolean;
    /** 发货单|同步批号小号 */
    sbatch: boolean;
    /** 发货单|同步发票号 */
    invoice: boolean;
    /** 发货单|核销 */
    hx: boolean;
    /** 承兑|电汇认款 */
    rk: boolean;
    /** 集采结算|关联细单 */
    relation: boolean;
    /** 借支协议|归还 */
    return: boolean;
    /** 退货单|标记已处理 */
    mark: boolean;
    /** 物流标签|取消出库 */
    cancel_outbound: boolean;
}
