import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface MoneyTurnMarginMockData extends BaseMock {

}
class MoneyTurnMarginMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 申请日期
                "date|+1": Mock.Random.date(),
                // 编号
                "no|+1": [
                    "SFSF85",
                    "4SD11SD",
                    "lkJHKJB41",
                ],
                // 业务员
                "customer|+1": [
                    { id: 233, name: "黄兴国" },
                    { id: 2733, name: "马伟良" },
                    { id: 676, name: "余荣梅" },
                    { id: 5233, name: "妙方" },
                ],
                // 部门
                "dept|+1": [
                    {id: 2, name: "湖南骨科线"},
                    {id: 3, name: "辽宁办事处"},
                    {id: 4, name: "云南办事处"},
                    {id: 5, name: "总代事业部"},
                ],
                // 单位名称
                "company|+1": [
                    {id: 232, name: '义乌市济民医药连锁有限公司'},
                    {id: 435, name: '贵州清本源药业有限公司'},
                    {id: 553, name: '哈尔滨海通医药有限公司'},
                    {id: 3456, name: '广东嘉鑫药业有限公司'},
                ],
                // 区域经理
                "creator|+1": [
                    { id: 233, name: "黄兴国" },
                    { id: 2733, name: "马伟良" },
                    { id: 676, name: "余荣梅" },
                    { id: 5233, name: "妙方" },
                ],
                // 货款转保证金金额
                "amount|+1": [
                    68225,
                    28305,
                    30799,
                    22565,
                ],
                // 转款原因
                "memo|+1": [
                    '测试',
                    '货款',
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

let payee = new MoneyTurnMarginMock();
export const MoneyTurnMarginRequest = {
    // 获取数据
    'GET /transfer/money-turn-margin': (req: MockRequest) => { 
        // debugger;
        return payee.list(req.queryString);
    },
    // 添加数据列表
    'POST /transfer/money-turn-margin/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /transfer/money-turn-margin/:id': (req: MockRequest) => {
        return payee.view(req.params.id);
    },
    // 保存数据
    'POST /transfer/money-turn-margin/:id': (req: MockRequest) => {
        payee.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /transfer/money-turn-margin': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            payee.remove(req.queryString.id);
        }
    },
};