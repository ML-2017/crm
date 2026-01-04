import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface HonorcheckMockData extends BaseMock {

}
class HonorcheckMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "hbj|+1": [
                    '30600548',
                    '295894668',
                    '299919192',
                    '267595187',
                ],
                "trade_date|+1": Mock.Random.date(),
                "customer_name|+1": [
                    {text: "瑞康医药股份有限公司", id: "10809"},
                    {text: "四川省广元市药业有限责任公司", id: "6467"},
                    {text: "湖南博瑞药业有限公司", id: "11078"},
                    {text: "潮州市宏伟药业有限公司", id: "9491"},
                ],
                "auditor|+1": [
                    'admin',
                ],
                "incoming_price|+1": [
                    150000,
                    50000,
                    20000,
                    12000,
                ],
                "total_price|+1": [
                    0,
                ],
                "surplus_price|+1": [
                    150000,
                    50000,
                    20000,
                    12000,
                ],
                "status|+1": [
                    '所有',
                    '未确认完成',
                    '已确认完成',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let honorcheck = new HonorcheckMock();
export const HonorcheckRequest = {
    // 获取数据
    'GET /recognition/honorcheck': (req: MockRequest) => { 
        return honorcheck.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/honorcheck/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/honorcheck/:id': (req: MockRequest) => {
        return honorcheck.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/honorcheck/:id': (req: MockRequest) => {
        honorcheck.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/honorcheck': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            honorcheck.remove(req.queryString.id);
        }
    },
};