import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SettlementApplyMockData extends BaseMock {

}
class SettlementApplyMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|+1": 100,
                // 流程
                "flow|+1": [
                    0,
                    1,
                ],
                // 业务员
                "salesman|+1": [
                    {id: Math.floor(Math.random() * 100), name: '刘凤海', dept: '临床部', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '祖巾晶', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '陈兵', dept: '财务部', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '邵艳丽', dept: '临床部', date: Mock.Random.date('yyyy-MM-dd')},
                ],
                // 推广人
                "popularizing_person|+1": [
                    {id: Math.floor(Math.random() * 100), name: '陈守闯', dept: '临床部', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '黄蓉', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '高笑', dept: '财务部', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '赵金云', dept: '临床部', date: Mock.Random.date('yyyy-MM-dd')},
                ],
                // 配送公司
                "distribution_company|+1": [
                    "秦皇岛德信医药有限责任公司",
                    "秦皇岛德信北方医药有限责任公司",
                    "张家口市天和医药有限公司",
                    "丰宁满族自治县医药药材公司",
                ],
                // 区域经理
                "regional_manager|+1": [
                    {id: Math.floor(Math.random() * 100), name: '任上飞', per: '5%', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '刘小伟', per: '1%', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '盛琼艳', per: '20%', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                    {id: Math.floor(Math.random() * 100), name: '胡铭国', per: '38%', dept: '营销中心', date: Mock.Random.date('yyyy-MM-dd')},
                ],
                // 部门
                "department|+1": [
                    "河北办事处",
                    "湖北办事处",
                    "湖南骨科线",
                    "重庆办事处",
                ],
                // 费用形式
                "cost_form|+1": [
                    {text: '其他', per: '10%' },
                    {text: 'RZ', per: '0%' },
                    {text: '自行提供票据', per: '10%' },
                ],
                // 历史尾款
                "historical_end|+1": [
                    0,
                    10,
                    200,
                    654,
                ],
                // 本单金额
                "this_price|+1": [
                    -12096,
                    -28305,
                    30799,
                    22565,
                ],
                // 共付金额
                "total_price|+1": [
                    0,
                    28305,
                    30799,
                    22565,
                ],
                // 尾款金额
                "end_amount|+1": [
                    12096,
                    0,
                    10,
                    20,
                ],
                // 尾款是否贴票
                "sticker_ticket|+1": [
                    true,
                    false,
                ],
                // 杂费
                "incidentals_price|+1": [
                    0,
                    21,
                    365,
                    74,
                ],
                // 发货方式
                "delivery_mode|+1": [
                    {text: '非授信', per: '0%'},
                    {text: '有推广保证金授信', per: '1%'},
                ],
                // 流向借支
                "flow_loan|+1": [
                    {status: true, per: '10%'},
                    {status: true, per: '2%'},
                    {status: false, per: '6%'},
                    {status: true, per: '0%'},
                ],
                // 录入日期
                "create_date|+1": Mock.Random.date(),
                // 区域经理
                "RManager|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                // 区域经理审核时间
                "RManager_date|+1": Mock.Random.date(),
                // 片区经理审核
                "DManager|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                // 片区经理审核时间
                "DManager_date|+1": Mock.Random.date(),
                // 结算会计审核
                "SAccounting|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                // 结算会计审核时间
                "SAccounting_date|+1": Mock.Random.date(),
                // 结算组长审核
                "SLeader|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                // 结算组长审核时间
                "SLeader_date|+1": Mock.Random.date(),
                // 财务副经理审核
                "DFManager|+1": [
                    '邓璐舒',
                    '宋增琦',
                    '向昭',
                    '车炜安',
                ],
                // 财务副经理审核时间
                "DFManager_date|+1": Mock.Random.date(),
                // 流程完成
                "process_completion|+1": [
                    true,
                    false,
                ],
                // 备注
                "remark|+1": Mock.Random.date(),
                "createAt|+1": Mock.Random.date(),
                // 创建人
                "creator": {
                    id: 963,
                    name: "陈星",
                    position: "系统管理员",
                    dept_name: "营销中心",
                },
                // 最后更新人
                "updater": {
                    id: 963,
                    name: "陈星",
                    position: "系统管理员",
                    dept_name: "营销中心",
                },
                /** 收款人 */
                "merge|1-6": [
                    {
                        // id
                        "id|1-100": 100,
                        // 类型
                        type: '取整',
                        // 收款人姓名
                        name: '林火庆',
                        // 开户行
                        bank: '中国工商银行湖北武汉市红卫路支行',
                        // 银行账号
                        bank_account: '6215593202016830625',
                        // 付款金额
                        payee_price: 5454,
                        // 分配金额
                        distribution_price: 456,
                        // 付款时间
                        payee_date:  Mock.Random.date(),
                        // 备注
                        remark: '...',
                    }
                ],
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

    /**
     * 查看
     * @param {number} id 
     */
    view(id: number): any {
        return this._originData.filter(v => v.id == id)[0];
    }

    /**
     * 批量删除
     * @param {string} ids 
     */
    remove(ids: string[]): void {
        ids.forEach(id => {
            remove(this._originData, v => v.id === parseInt(id));
        });
    }
    
    /**
     * 保存
     * @param {number} id 
     * @param {any} item
     */
    save(id: number, item: any): void {
        let o = find(this._originData, f => f.id == id);
        if(o) {
            this._originData.forEach((v, key) => {
                if(v.id == id) {
                    this._originData[key] = item;
                }
            });
        } else {
            this._originData.unshift(item);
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


let settlementApply = new SettlementApplyMock();
export const SettlementApplyRequest = {
    // 获取数据
    'GET /settlement/apply': (req: MockRequest) => { 
        // debugger;
        return settlementApply.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/apply/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/apply/:id': (req: MockRequest) => {
        return settlementApply.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/apply/:id': (req: MockRequest) => {
        settlementApply.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/apply': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            settlementApply.remove(req.queryString.id);
        }
    },
};