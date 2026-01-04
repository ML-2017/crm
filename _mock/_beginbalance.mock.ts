import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface BeginbalanceMockData extends BaseMock {

}
class BeginbalanceMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "cpersoncode_text|+1": [
                    {text: '徐珍燕', id: '90204640'},
                    {text: '杨鹏', id: '902191958'},
                    {text: '曹智刚', id: '90202045'},
                    {text: '向往', id: '20012'},
                ],
                "ccuscode_name|+1": [
                    {text: "瑞康医药股份有限公司", id: "10809"},
                    {text: "四川省广元市药业有限责任公司", id: "6467"},
                    {text: "湖南博瑞药业有限公司", id: "11078"},
                    {text: "潮州市宏伟药业有限公司", id: "9491"},
                ],
                "type|+1": [
                    "电汇",
                    "承兑",
                ],
                "zk_money|+1": [
                    97812,
                    2200,
                    22632,
                    14836.8,
                ],
                "bzj_money|+1": [
                    "0",
                    "433916 106361",
                ],
                "status|+1": [
                    '有余额时允许核销',
                    '不可认款',
                    '固定允许核销',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let beginbalance = new BeginbalanceMock();
export const BeginbalanceRequest = {
    // 获取数据
    'GET /recognition/beginbalance': (req: MockRequest) => { 
        return beginbalance.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/beginbalance/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/beginbalance/:id': (req: MockRequest) => {
        return beginbalance.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/beginbalance/:id': (req: MockRequest) => {
        beginbalance.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/beginbalance': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            beginbalance.remove(req.queryString.id);
        }
    },
};