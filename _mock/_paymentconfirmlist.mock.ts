import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PaymentconfirmlistMockData extends BaseMock {

}
class PaymentconfirmlistMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 到款单号
                "cdkvouchid|+1": [
                    '0000011346',
                    '0000010895',
                    '0000010885',
                    '0000010860',
                ],
                // 客户编码
                "customer_code|+1": [
                    '1020012',
                ],
                // 客户简称
                "customer_name|+1": [
                    '湖南新阳光医药有限公司',
                ],
                // 到款金额
                "total_price|+1": [
                    50112,
                    13600,
                    37584,
                    10800,
                ],
                // 累计确认金额
                "confirm_price|+1": [
                    50112,
                    13600,
                    37584,
                    10800,
                ],
                // 待确认金额
                "stay_price|+1": [
                    0,
                ],
                // 确认金额
                "incoming_price|+1": [
                    50112,
                    13600,
                    37584,
                    10800,
                ],
                // 核销金额
                "verification_price|+1": [
                    50112,
                    13600,
                    37584,
                    10800,
                ],
                // 业务员编码
                "cpersoncode_code|+1": [
                    '9202743',
                    '902021111',
                    '9202743',
                    '902020014',
                ],
                // 业务员名称
                "cpersoncode_name|+1": [
                    '于新',
                    '蒋莫畏	',
                    '蒋明乐',
                    '曾太平',
                ],
                // 区域经理
                "cstcode_user|+1": [
                    {text: "朱丹", id: "10809"},
                    {text: "赵泽宇", id: "6467"},
                    {text: "夏林", id: "11078"},
                    {text: "姜娟娟", id: "9491"},
                ],
                // 部门编码
                "dept_code|+1": [
                    '120',
                    '145',
                    '168',
                    '198',
                ],
                // 部门名称
                "dept_name|+1": [
                    '湖南办事处',
                ],
                // 款项类型
                "money_type|+1": [
                    '货款',
                ],
                // 还借支类别
                "loan_category|+1": [],
                // 确认人
                "confirmer|+1": [
                    '朱丹',
                    '赵泽宇',
                    '夏林',
                    '姜娟娟',
                ],
                // 确认日期
                "confirmation_date|+1": Mock.Random.date(),
                // 审核人
                "auditor|+1": [
                    '朱丹',
                    '赵泽宇',
                    '夏林',
                    '姜娟娟',
                ],
                // 审核日期
                "audit_date|+1": Mock.Random.date(),
                // 生单状态
                "order_state|+1": [
                    true,
                    false,
                ],
                // 交易日期
                "transaction_date|+1": Mock.Random.date(),
                // 行标记
                "row_marking|+1": [
                    'A0667',
                    'A1922',
                    'A1657',
                    'A1071',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let paymentconfirmlist = new PaymentconfirmlistMock();
export const PaymentconfirmlistRequest = {
    // 获取数据
    'GET /recognition/paymentconfirmlist': (req: MockRequest) => { 
        return paymentconfirmlist.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/paymentconfirmlist/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/paymentconfirmlist/:id': (req: MockRequest) => {
        return paymentconfirmlist.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/paymentconfirmlist/:id': (req: MockRequest) => {
        paymentconfirmlist.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/paymentconfirmlist': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            paymentconfirmlist.remove(req.queryString.id);
        }
    },
};