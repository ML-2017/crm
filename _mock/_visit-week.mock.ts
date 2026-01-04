import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface VisitWeekMockData extends BaseMock {

}
class VisitWeekMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 月份
                "year|+1": [
                    "2018",
                    "2018",
                    "2018",
                ],
                // 商机数量
                "visit_num|+1": [
                    1,
                    14,
                    11,
                ],
                // 客户经理
                "client_manager|+1": [
                    "孙花魁",
                    "张伟清",
                    "曹建霞",
                ],
                "createAt|+1": Mock.Random.date('yyyy-MM-dd'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let visitWeek = new VisitWeekMock();
export const visitWeekRequest = {
    // 获取数据
    'GET /marketing/visit-week': (req: MockRequest) => { 
        // debugger;
        return visitWeek.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/visit-week/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/visit-week/:id': (req: MockRequest) => {
        return visitWeek.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/visit-week/:id': (req: MockRequest) => {
        visitWeek.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/visit-week': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            visitWeek.remove(req.queryString.id);
        }
    },
};