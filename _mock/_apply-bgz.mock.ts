import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SettlementApplyBgzMockData extends BaseMock {

}
class SettlementApplyBgzMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|+1": 100,
                // 流程
                "flow|+1": [
                    '未提交审批',
                    '片区经理审批● 审',
                    '片区经理审批● 完',
                ],
                // 部门
                "dept|+1": [
                    {id: 22, name: '陕西办事处'},
                    {id: 5, name: '河北办事处'},
                    {id: 10, name: '湖南骨科线'},
                    {id: 24, name: '四川办事处'}
                ],
                // 年度
                "year|+1": Mock.Random.date("yyyy"),
                // 月度
                "month|+1": Mock.Random.date("MM"),
                // 本单结算差额
                "balance_sheet|+1": [
                    0,
                    28305,
                    30799,
                    22565,
                ],
                // 费用支持
                "cost_support|+1": [
                    0,
                    28305,
                    30799,
                    22565,
                ],
                // 费用支持备注
                "cost_support_memo|+1": [
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                ],
                // 税额
                "tax_limit|+1": [
                    3455,
                    6767,
                    8989,
                    8976,
                ],
                // 扣除发货未回款
                "unpaid|+1": [
                    244,
                    788,
                    5445,
                    7567,
                ],
                // 扣除发货未回款备注
                "unpaid_memo|+1": [
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                ],
                // 应扣除提成
                "deduction_commission|+1": [
                    23,
                    453,
                    5445,
                    7567,
                ],
                // 应扣除提成备注
                "deduction_commission_memo|+1": [
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '季度结算',
                    '镜湖区晓燕商务信息咨询服务部',
                ],
                // 承兑回款金额
                "cd_hk_price|+1": [
                    12096,
                    0,
                    56777,
                    567888,
                ],
                // 承兑扣点
                "cd_kd|+1": [
                    '10%',
                    '20%',
                    '40%',
                    '30%',
                ],
                // 承兑手续费
                "cd_poundage|+1": [
                    232,
                    23,
                    345,
                    76,
                ],
                // 其他
                "other|+1": [
                    '工资',
                    '营销费用',
                    '奖金支持',
                ],
                // 其他备注
                "other_memo|+1": [
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                ],
                // 当月费用
                "monthly_cost|+1": [
                    12096,
                    0,
                    3434,
                    3546,
                ],
                // 本月结算余额
                "monthly_balance|+1": [
                    12096,
                    0,
                    56777,
                    567888,
                ],
                // 上月止结算余额
                "js_balance|+1": [
                    12096,
                    0,
                    3434,
                    3546,
                ],
                // 本月支出
                "monthly_pay|+1": [
                    3434,
                    3546,
                    56777,
                    567888,
                ],
                // 累计结算余额
                "total_balance|+1": [
                    12096,
                    0,
                    10,
                    20,
                ],
                // 备注
                "memo|+1": [
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                    '',
                    '镜湖区晓燕商务信息咨询服务部',
                    '镜湖区晓燕商务信息咨询服务部',
                ],
                // 结算日期
                "js_date|+1": Mock.Random.date(),

                /** 申请单 */
                "apply|1-60": [
                    {
                        "id|+1": 100,
                        code: codeData(),
                        goods: goodsData(),
                        settle: settleData(),
                        sendGoods: sendGoodsData(),
                        telegraphic: telegraphicData(),
                        honour: honourData(),
                    },
                ]
              },
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }

    /**
     * 获取列表
     * @param {pi: number, ps: number} query 
     */
    list(query: {pi: number, ps: number}): any {
        this._allData = this._originData; // 每次查询重新赋值
        let count: number = this._originData.length,
            data: any = chunk(this._allData, query.ps);
        if(!isEmpty(query)) {
            return {
                code: 0,
                count: count,
                data: data[query.pi-1],
                msg: 'success',
            };
        } else {
            return {
                code: 0,
                count: 0,
                data: [],
                msg: 'success',
            }
        }
    }
}

/** 单号数据 */
function codeData(): any {
    return {
        // 销售申请单
        apply_code: Math.random() * 393770,
        // 发货单退货记录
        invoice_code: Math.random() * 393770,
        // 结算价
        settlement_price: Math.random() * 937,
        // ERP发货单
        uf_invoice_code: '0000330945',
        // ERP发货单行号
        uf_invoice_row: '460593',
        // 备案表编号
        preparation_code: ' #3649 /9481',
    }
}

/** 货品数据 */
function goodsData(): any {
    return {
        // 名称
        name: '(175) 藤黄健骨片',
        // 规格
        rule: ' 0.5g×12片/板×3板/盒×400盒/件',
        // 单位
        unit: '盒',
        // 批号
        lot_num: Math.random() * 181217,
    }
}

/** 结算数据 */
function settleData(): any {
    return {
        // 商业采购价
        purchase_price: Math.random() * 33, 
        // 推广供价
        spread_price: Math.random() * 34,
        // 结算类型
        settle_type: '正常结算',
        // 结算级别
        settlel_level: '一级',
        // 一级结算
        level_1: '0（预占800）',
        // 二级结算
        level_2: '0（预占0）',
        // 电汇可结
        telegraphic: Math.random() * 800,
        // 承兑可结
        honour: Math.random() * 12,
        // 杂费
        incidentals: Math.random() * 8,
    }
}

/** 发货单数据 */
function sendGoodsData(): any {
    return {
        // 发货数量
        number: Math.random() * 800,
        // 报价
        price: Math.random() * 33.2,
        // 含税单价
        unit_price: 33.2,
        // 折扣额
        discount: Math.random() * 6,
        // 赠送数量
        largess_num: Math.random() * 2,
        // 税率
        tax_rate: '16%',
        // 客户
        customer: '邵阳九州通医药有限公司',
        // 价税合计
        total: Math.random() * 26560,
        // 核销金额
        check_price: Math.random() * 26560,
    }
}

/** 承兑数据 */
function  honourData(): any {
    return {
        // 金额
        price: Math.random() * 26560,
        // 数量
        number: Math.random() * 800,
        // 扣点
        buckle: '0%',
        // 结算
        settle: Math.random() * 15319.1808,
    }

}

/** 电汇数据 */
function  telegraphicData(): any {
    return {
        // 金额
        price: Math.random() * 26560,
        // 数量
        number: Math.random() * 800,
        // 扣点
        buckle: '0%',
        // 结算
        settle: Math.random() * 15319.1808,
    }

}


let settlementApplyBgz = new SettlementApplyBgzMock();
export const SettlementApplyBgzRequest = {
    // 获取数据
    'GET /settlement/apply/bgz/list': (req: MockRequest) => { 
        // debugger;
        return settlementApplyBgz.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/apply/bgz/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/apply/bgz/:id': (req: MockRequest) => {
        return settlementApplyBgz.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/apply/bgz/:id': (req: MockRequest) => {
        settlementApplyBgz.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/apply/bgz': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            settlementApplyBgz.remove(req.queryString.id);
        }
    },
};