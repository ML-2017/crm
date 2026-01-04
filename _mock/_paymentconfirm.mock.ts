import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PaymentconfirmMockData extends BaseMock {

}
class PaymentconfirmMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "chbj|+1": [
                    "A0453",
                    "A0610",
                    "A0940",
                    "A0998",
                    "A1154",
                ],
                "cvouchid|+1": [
                    "0000011338",
                    "0000011346",
                    "0000011364",
                    "0000011365",
                    "0000011374",
                ],
                "ddate1|+1": Mock.Random.date(),
                "ddate2|+1": Mock.Random.date(),
                "customer_name|+1": [
                    "洛阳明康药业有限公司",
                    "衡阳市康馨医药有限责任公司",
                    "山东东弘医药有限公司",
                    "上药控股山东有限公司青岛分公司",
                    "四川省蓉康鑫医药器械有限公司",
                ],
                "auditor|+1": [
                    "何叶",
                    "何叶",
                    "何叶",
                    "何叶",
                ],
                "imoney|+1": [
                    "7,020.00",
                    "12,000.00",
                    "33,000.00",
                    "5,997.60",
                    "9,360.00",
                ],
                "total_price|+1": [
                    "14,352.00",
                    "14,352.00",
                    "0.00",
                    "34,210.40",
                    "42,735.00",
                ],
                "status|+1": [
                    false,
                    true,
                ],
                "updateAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let paymentconfirm = new PaymentconfirmMock();
export const PaymentconfirmRequest = {
    // 获取数据
    'GET /recognition/paymentconfirm': (req: MockRequest) => { 
        // debugger;
        return paymentconfirm.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/paymentconfirm/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/paymentconfirm/:id': (req: MockRequest) => {
        return paymentconfirm.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/paymentconfirm/:id': (req: MockRequest) => {
        paymentconfirm.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/paymentconfirm': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            paymentconfirm.remove(req.queryString.id);
        }
    },
};