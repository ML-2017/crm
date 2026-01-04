import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface AliasTypeMockData extends BaseMock {

}
class AliasTypeMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "name|+1": [
                  "药品名称",
                  "药品规格",
                  "医院名称",
                  "药店名称",
                  "	哈哈哈",
                ],
                "op_code|+1": [
                    'yaopinmingchen',
                    "yaopinguige",
                    "yiyuanmingchen",
                    "yaodianmingchen",
                    "hahaha",
                ],
                "createdAt": Mock.mock('@date()'),
                "updatedAt": Mock.mock('@date()'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}




let aliasType = new AliasTypeMock();
export const aliasTypeRequest = {
    // 获取数据
    'GET /basis/alias-type': (req: MockRequest) => { 
        // debugger;
        return aliasType.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/alias-type/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/alias-type/:id': (req: MockRequest) => {
        return aliasType.view(req.params.id);
    },
    // 保存数据
    'POST /basis/alias-type/:id': (req: MockRequest) => {
        aliasType.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/alias-type': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            aliasType.remove(req.queryString.id);
        }
    },
};