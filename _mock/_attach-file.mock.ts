import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface attachListMockData extends BaseMock {

}
class AttachListMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "op_id|500-1500": 2500,
                "pk_id|800-2500": 3500,
                "file_name|+1": [
                    "注射用盐酸头孢吡肟市场调研简易报告.jpg",
                    "元七骨痛酊.jpg",
                    "赫山区衡龙桥镇卫生院.jpg",
                    "安化县龙塘乡卫生院.jpg",
                    "资阳区新桥河镇李昌港卫生院.jpg",
                ],
                "file_size|500-3500": 3500,
                "user_name|+1": [
                    "陈星",
                    "陈星",
                    "陈星",
                    "陈星",
                    "陈星",
                ],
                "createdAt": Mock.mock('@date()'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let attachList = new AttachListMock();
export const attachListRequest = {
    // 获取数据
    'GET /basis/attach-file-list': (req: MockRequest) => { 
        // debugger;
        return attachList.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/attach-file-list/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/attach-file-list/:id': (req: MockRequest) => {
        return attachList.view(req.params.id);
    },
    // 保存数据
    'POST /basis/attach-file-list/:id': (req: MockRequest) => {
        attachList.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/attach-file-list': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            attachList.remove(req.queryString.id);
        }
    },
};