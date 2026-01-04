import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface FhdhkjsbMockData extends BaseMock {

}
class FhdhkjsbMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 单据状态
                "bill_status|+1": [
                    0,
                    1,
                    2,
                ],
                // 部门名称
                "department|+1": [
                    '湖南办事处',
                    '总代事业部',
                    '陕西办事处',
                ],
                // 发货单号
                "delivery_num|+1": [
                    "298431",
                    "298411",
                    "298428",
                ],
                // 手写单号
                "handwritten_num|+1": [
                    '358697',
                    '358695',
                    '358694',
                ],
                // 发货日期
                "delivery_date|+1": Mock.Random.date('yy-MM-dd'),
                // 区域经理
                "regional_manager|+1": [
                    '夏林',
                    '向昭',
                    '姜娟娟',
                ],
                // 配送公司
                "distribution_company|+1": [
                    '湖南济明医药有限公司',
                    '湖南津湘药业有限公司',
                    '内蒙古海王医药有限公司',
                ],
                // 业务员
                "salesman|+1": [
                    '刘玉国',
                    '曹智刚',
                    '妙方',
                ],
                // 品名
                "goods_name|+1": [
                    '金英胶囊',
                    '灵芝分散片',
                    '断血流分散片',
                ],
                // 规格
                "rule|+1": [
                    '0.5g/粒×12粒/板×2板/盒×400盒/件',
                    '0.15g×12片/板×3板/盒×400盒/件',
                    '0.5g×12片/板×3板/盒×400盒/件',
                ],
                // 批号
                "batch_num|+1": [
                    '180306',
                    '180301',
                    '180201',
                ],
                // 预计扣率
                "buckling_rate|+1": [
                    0.16,
                ],
                // 应结金额
                "amount_settled|+1": [
                    8568,
                    17035.2,
                    7758.24,
                ],
                // 已结金额
                "settled_amount|+1": [
                    0,11047.68,
                    2505.89,
                    4510.80,
                ],
                // 未结金额
                "outstanding_amount|+1": [
                    0,11047.68,
                    2505.89,
                    4510.80,
                ],
                // 已付金额
                "amount_paid|+1": [
                    5011.78,
                    4510.80,
                    4817.96,
                ],
                // 未付金额
                "unpaid_amount|+1": [
                    11047.68,
                    26277.56,
                    0,
                ],
                // 发货数量
                "shipment_quantity|+1": [
                    400,
                    800,
                    900,
                ],
                // 销售单价
                "selling_price|+1": [
                    35,
                    29.75,
                    22.94,
                ],
                // 销售金额
                "sales_amount|+1": [
                    14000,
                    23800,
                    11736,
                ],
                // 参考价
                "reference_price|+1": [
                    9.5,
                    4.4,
                    6.25,
                ],
                // 参考金额
                "reference_amount|+1": [
                    3800,
                    3520,
                    2500,
                ],
                // 扣除分值
                "deduction_score|+1": [
                    10200,
                    20280,
                    9236,
                ],
                // 核销完
                "verification|+1": [
                    true,
                    false,
                ],
                // 已核销
                "done_verification|+1": [
                    14000,
                    23800,
                    11736,
                ],
                // 未核销
                "no_verification|+1": [
                    0,
                    2204,
                    63655,
                ],
                // 结算完
                "done_settle|+1": [
                    true,
                    false,
                ],
                // 一级已结
                "one_done_settle|+1": [
                    400,
                    800,
                    900,
                ],
                // 一级未结
                "one_no_settle|+1": [
                    0,
                    800,
                    10975,
                ],
                // 二级已结
                "two_done_settle|+1": [
                    8,
                    380,
                    12754,
                ],
                // 二级未结
                "two_no_settle|+1": [
                    800,
                    0,
                    10975,
                ],
                "createAt|+1": Mock.Random.date('yyyy-MM-dd'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let fhdhkjsb = new FhdhkjsbMock();
export const fhdhkjsbRequest = {
    // 获取数据
    'GET /report/fhdhkjsb': (req: MockRequest) => { 
        // debugger;
        return fhdhkjsb.list(req.queryString);
    },
    // 添加数据列表
    'POST /report/fhdhkjsb/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /report/fhdhkjsb/:id': (req: MockRequest) => {
        return fhdhkjsb.view(req.params.id);
    },
    // 保存数据
    'POST /report/fhdhkjsb/:id': (req: MockRequest) => {
        fhdhkjsb.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /report/fhdhkjsb': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            fhdhkjsb.remove(req.queryString.id);
        }
    },
};