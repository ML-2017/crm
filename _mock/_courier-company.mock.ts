import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface courierCompanyMockData extends BaseMock {

}
class CourierCompanyMock extends BaseMock {
    constructor() {
        super();
        this._allData =(Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "name|+1": [
                  "EMS",
                  "中通",
                  "圆通",
                  "申通",
                  "快捷",
                  "天天",
                  "百世汇通",
                  "顺丰",
                ],
                "createdAt": Mock.mock('@date()'),
                "updatedAt": Mock.mock('@date()'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let courierCompany = new CourierCompanyMock();
export const courierCompanyRequest = {
    // 获取数据
    'GET /basis/courier-company': (req: MockRequest) => { 
        // debugger;
        return courierCompany.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/courier-company/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/courier-company/:id': (req: MockRequest) => {
        return courierCompany.view(req.params.id);
    },
    // 保存数据
    'POST /basis/courier-company/:id': (req: MockRequest) => {
        courierCompany.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/courier-company': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            courierCompany.remove(req.queryString.id);
        }
    },
};