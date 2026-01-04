import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface FactoryMockData extends BaseMock {
    id: number | string,
    customerName: string,
    oldUserName: string,
    targetUserName: string,
    update: string,
}
class FactoryMock extends BaseMock {
    constructor() {
        super();
        this._allData = this.factoryData.data = (Mock.mock({
            "array|100": [
              {
                "id|1-100": 100,
                "name|+1": [
                  "FS",
                  "BD",
                  "SH"
                ]
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}




let factory = new FactoryMock();
export const factoryRequest = {
    // 获取数据
    'GET /basis/factory': (req: MockRequest) => { 
        return factory.list(req.queryString);
    },
    // 获取数据
    'GET /basis/factory/edit/:id': (req: MockRequest) => {
        // return factory.edit(req.params.id);
    },
    // 添加数据列表
    'POST /basis/factory/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/factory/:id': (req: MockRequest) => {
        return factory.view(req.params.id);
    },
    // 保存数据
    'POST /basis/factory/:id': (req: MockRequest) => {
        factory.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/factory': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            factory.remove(req.queryString.id);
        }
    },
};