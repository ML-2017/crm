import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface TransferPaymentMockData extends BaseMock {

}
class TransferPaymentMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 申请日期
                "date|+1": Mock.Random.date(),
                // 转出客户
                "out_customer|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 转入客户
                "inside_customer|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 转出单位
                "out_company|+1": [
                    {id: 232, name: '义乌市济民医药连锁有限公司'},
                    {id: 435, name: '贵州清本源药业有限公司'},
                    {id: 553, name: '哈尔滨海通医药有限公司'},
                    {id: 3456, name: '广东嘉鑫药业有限公司'},
                ],
                // 转入单位
                "inside_company|+1": [
                    {id: 232, name: '义乌市济民医药连锁有限公司'},
                    {id: 435, name: '贵州清本源药业有限公司'},
                    {id: 553, name: '哈尔滨海通医药有限公司'},
                    {id: 3456, name: '广东嘉鑫药业有限公司'},
                ],
                // 转出区域经理
                "out_creator|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 转入区域经理
                "inside_creator|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 付款金额
                "pay_amount|+1": [
                    68225,
                    28305,
                    30799,
                    22565,
                ],
                // 转款原因
                "memo|+1": [
                    '测试',
                    '备注',
                    'ok',
                    '准备好了吗',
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

let payee = new TransferPaymentMock();
export const TransferPaymentRequest = {
    // 获取数据
    'GET /transfer/transfer-payment': (req: MockRequest) => { 
        // debugger;
        return payee.list(req.queryString);
    },
    // 添加数据列表
    'POST /transfer/transfer-payment/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /transfer/transfer-payment/:id': (req: MockRequest) => {
        return payee.view(req.params.id);
    },
    // 保存数据
    'POST /transfer/transfer-payment/:id': (req: MockRequest) => {
        payee.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /transfer/transfer-payment': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payee.remove(req.queryString.id);
        }
    },
};