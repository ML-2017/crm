import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface AliasListMockData extends BaseMock {

}
class AliasListMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "type_id|+1": [
                    "药品名称",
                    "药品名称",
                    "药品名称",
                    "药品名称",
                    "药品名称",
                ],
                "name|+1": [
                  "赖氨酸维B12颗粒",
                  "元七骨痛酊",
                  "衡龙桥镇卫生院",
                  "龙塘乡卫生院",
                  "	新桥河镇卫生院",
                ],
                "aname|+1": [
                    "赖氨酸维B12颗粒",
                    "元七骨痛酊",
                    "赫山区衡龙桥镇卫生院",
                    "安化县龙塘乡卫生院",
                    "资阳区新桥河镇李昌港卫生院",
                ],
                "creator_id|+1": [
                    "陈星",
                    "陈星",
                    "陈星",
                    "陈星",
                    "陈星",
                ],
                "createdAt": Mock.mock('@date()'),
                "updatedAt": Mock.mock('@date()'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let aliasList = new AliasListMock();
export const aliasListRequest = {
    // 获取数据
    'GET /basis/alias-list': (req: MockRequest) => { 
        // debugger;
        return aliasList.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/alias-list/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/alias-list/:id': (req: MockRequest) => {
        return aliasList.view(req.params.id);
    },
    // 保存数据
    'POST /basis/alias-list/:id': (req: MockRequest) => {
        aliasList.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/alias-list': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            aliasList.remove(req.queryString.id);
        }
    },
};