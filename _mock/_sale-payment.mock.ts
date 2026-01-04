import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SalePaymentMockData extends BaseMock {

}
class SalePaymentMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 申请日期
                "date|+1": Mock.Random.date(),
                // 单位名称
                "company|+1": [
                    {id: 232, name: '义乌市济民医药连锁有限公司'},
                    {id: 435, name: '贵州清本源药业有限公司'},
                    {id: 553, name: '哈尔滨海通医药有限公司'},
                    {id: 3456, name: '广东嘉鑫药业有限公司'},
                ],
                // 业务员
                "customer|+1": [
                    { id: 233, name: "黄兴国" },
                    { id: 2733, name: "马伟良" },
                    { id: 676, name: "余荣梅" },
                    { id: 5233, name: "妙方" },
                ],
                // 付款金额
                "pay_amount|+1": [
                    68225,
                    28305,
                    30799,
                    22565,
                ],
                // 付款原因
                "pay_memo|+1": [
                    '测试',
                    '货款',
                ],
                // 经办人
                "creator|+1": [
                    { id: 233, name: "黄兴国" },
                    { id: 2733, name: "马伟良" },
                    { id: 676, name: "余荣梅" },
                    { id: 5233, name: "妙方" },
                ],
                // 收款单位开户名
                "bank_name|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 收款单位开户行
                "bank_deposit|+1": [
                    '中国农业银行',
                    '中国银行',
                    '中国工商银行',
                    '中国建设银行',
                ],
                // 收款单位银行账号
                "bank_account|+1": [
                    '5423024512781523132122',
                    '5423024512781523137622',
                    '5423024543441523132122',
                    '5423024513434423132122',
                ],
                // 创建日期
                "created_at|+1": Mock.Random.date(),
                // 更新日期
                "updated_at|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let payee = new SalePaymentMock();
export const SalePaymentRequest = {
    // 获取数据
    'GET /transfer/sale-payment': (req: MockRequest) => { 
        // debugger;
        return payee.list(req.queryString);
    },
    // 添加数据列表
    'POST /transfer/sale-payment/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /transfer/sale-payment/:id': (req: MockRequest) => {
        return payee.view(req.params.id);
    },
    // 保存数据
    'POST /transfer/sale-payment/:id': (req: MockRequest) => {
        payee.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /transfer/sale-payment': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payee.remove(req.queryString.id);
        }
    },
};