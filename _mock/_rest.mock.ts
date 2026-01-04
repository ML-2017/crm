import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface RestMockData extends BaseMock {

}
class RestMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 推广人
                "popularizing_person|+1": [
                    {id: 32128, name: '何波'},
                    {id: 22505, name: '刘强'},
                    {id: 32398, name: '倪桂英'},
                    {id: 25631, name: '蒋勇'},
                ],
                // 剩余尾款
                "remainder_end|+1": [
                    -864,
                    0,
                    67,
                    2772,
                ],
                // 创建时间
                "createAt|+1": Mock.Random.date(),
                // 更新时间
                "updateAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let rest = new RestMock();
export const RestRequest = {
    // 获取数据
    'GET /settlement/rest': (req: MockRequest) => { 
        // debugger;
        return rest.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/rest/add': (req: MockRequest) => {
        console.log(rest);
    },
    // 查看
    'GEt /settlement/rest/:id': (req: MockRequest) => {
        return rest.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/rest/:id': (req: MockRequest) => {
        rest.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/rest': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            rest.remove(req.queryString.id);
        }
    },
};