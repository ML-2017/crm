import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface VisitMonthMockData extends BaseMock {

}
class VisitMonthMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 月份
                "month|+1": [
                    "2018-10",
                    "2018-09",
                    "2018-08",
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

let visitMonth = new VisitMonthMock();
export const visitMonthRequest = {
    // 获取数据
    'GET /marketing/visit-month': (req: MockRequest) => { 
        // debugger;
        return visitMonth.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/visit-month/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/visit-month/:id': (req: MockRequest) => {
        return visitMonth.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/visit-month/:id': (req: MockRequest) => {
        visitMonth.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/visit-month': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            visitMonth.remove(req.queryString.id);
        }
    },
};