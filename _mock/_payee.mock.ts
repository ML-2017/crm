import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PayeeMockData extends BaseMock {

}
class PayeeMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 结算单号
                "statement_number|+1": [
                    11,
                    27,
                    27,
                    30,
                ],
                // 付款信息
                "payment_information|+1": [
                    {name: '周娟', date: Mock.Random.date('yyyy-MM-dd')},
                    {name: '张珍宜', date: Mock.Random.date('yyyy-MM-dd')},
                    {name: '王利红', date: Mock.Random.date('yyyy-MM-dd')},
                    {name: '曹彩禄', date: Mock.Random.date('yyyy-MM-dd')},
                ],
                // 部门
                "department|+1": [
                    "湖南骨科线",
                    "辽宁办事处",
                    "云南办事处",
                    "总代事业部",
                ],
                // 区域经理
                "regional_manager|+1": [
                    "喻思",
                    "胡建山",
                    "姜娟娟",
                    "温晓成",
                ],
                // 业务员
                "salesman|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 推广人
                "popularizing_person|+1": [
                    '黄兴国',
                    '马伟良',
                    '刘德翠',
                    '张志勇',
                ],
                // 费用形式
                "cost_form|+1": [
                    '自行提供票据',
                    '其他',
                ],
                // 类型
                "type|+1": [
                    '报销',
                    '取整',
                ],
                // 序号
                "order_number|+1": [
                    4097,
                    2,
                    13,
                    4112,
                ],
                // 付款金额
                "payment_amount|+1": [
                    0,
                    28305,
                    30799,
                    22565,
                ],
                // 收款人
                "payee|+1": [
                    '黄兴国',
                    '马伟良',
                    '刘德翠',
                    '广州妙方医药有限公司',
                ],
                // 开户行
                "bank_deposit|+1": [
                    '建行衡阳市红湘路支行',
                    '建行衡阳市红湘路支行',
                    '中国农业银行大庆分行（黑龙江大庆市）',
                    '中国农业银行大庆分行（黑龙江大庆市）',
                ],
                // 银行账号
                "bank_account|+1": [
                    '6227002951070065060',
                    '6227002951070065060',
                    '6228481596122456268',
                    '6228481596122456268',
                ],
                // 合并记录
                "consolidated_record|+1": [
                    1617,
                    1512,
                    41,
                    36,
                ],
                // 备注
                "remarks|+1": [
                    '~',
                ],
                // 结算单最后更新日期
                "end_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 结算会计办结时间（正序）
                "completion_time|+1": Mock.Random.date(),
                // 排款日期
                "discharge_date|+1": Mock.Random.date(),
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let payee = new PayeeMock();
export const PayeeRequest = {
    // 获取数据
    'GET /settlement/payee': (req: MockRequest) => { 
        // debugger;
        return payee.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/payee/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/payee/:id': (req: MockRequest) => {
        return payee.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/payee/:id': (req: MockRequest) => {
        payee.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/payee': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payee.remove(req.queryString.id);
        }
    },
};