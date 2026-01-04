import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface CustomerPaymentMockData extends BaseMock {

}
class CustomerPaymentMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 业务经办人
                "salesman|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 单位名称
                "company|+1": [
                    {id: 232, name: '义乌市济民医药连锁有限公司'},
                    {id: 435, name: '贵州清本源药业有限公司'},
                    {id: 553, name: '哈尔滨海通医药有限公司'},
                    {id: 3456, name: '广东嘉鑫药业有限公司'},
                ],
                
                // 区域
                "region|+1": [
                    "云南",
                    "福建",
                    "海南",
                    "上海",
                ],
                // 汇款日期
                "date|+1": Mock.Random.date(),
                // 汇入行
                "pay_bank|+1": [
                    '建行衡阳市红湘路支行',
                    '建行衡阳市红湘路支行',
                    '中国农业银行大庆分行（黑龙江大庆市）',
                    '中国农业银行大庆分行（黑龙江大庆市）',
                ],
                // 汇入金额
                "pay_amount|+1": [
                    0,
                    28305,
                    30799,
                    22565,
                ],
                // 汇款人(单位)
                "payee|+1": [
                    '人福医药咸宁有限公司',
                    '山东海州医药有限公司',
                    '深圳华润三九医药贸易有限公司',
                    
                    '四川省万和缘药业连锁有限公司',
                ],
                // 区域经理
                "creator_name|+1": [
                    "黄兴国",
                    "马伟良",
                    "余荣梅",
                    "妙方",
                ],
                // 部门
                "dept|+1": [
                    {id: 2, name: "湖南骨科线"},
                    {id: 3, name: "辽宁办事处"},
                    {id: 4, name: "云南办事处"},
                    {id: 5, name: "总代事业部"},
                ],
                // 备注
                "memo|+1": [
                    '测试',
                    '备注',
                    'ok',
                    '准备好了吗',
                ],
                "created_at|+1": Mock.Random.date(),
                "updated_at|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let payee = new CustomerPaymentMock();
export const CustomerPaymentRequest = {
    // 获取数据
    'GET /transfer/customer-payment': (req: MockRequest) => { 
        // debugger;
        return payee.list(req.queryString);
    },
    // 添加数据列表
    'POST /transfer/customer-payment/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /transfer/customer-payment/:id': (req: MockRequest) => {
        return payee.view(req.params.id);
    },
    // 保存数据
    'POST /transfer/customer-payment/:id': (req: MockRequest) => {
        payee.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /transfer/customer-payment': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payee.remove(req.queryString.id);
        }
    },
};