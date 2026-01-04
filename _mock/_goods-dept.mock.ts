import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface goodsDeptMockData extends BaseMock {

}
class GoodsDeptMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|1-100": 100,
                "dept_name|+1": [
                  "第三终端",
                  "零货部",
                  "医院事业部",
                  "总代事业部",
                ]
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}




let goodsdept = new GoodsDeptMock();
export const goodsdeptRequest = {
    // 获取数据
    'GET /basis/goods-dept': (req: MockRequest) => { 
        return goodsdept.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/goods-dept/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/goods-dept/:id': (req: MockRequest) => {
        return goodsdept.view(req.params.id);
    },
    // 保存数据
    'POST /basis/goods-dept/:id': (req: MockRequest) => {
        goodsdept.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/goods-dept': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            goodsdept.remove(req.queryString.id);
        }
    },
};