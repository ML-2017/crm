import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface drugflowMockData extends BaseMock {

}
class DrugflowMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 区域经理
                "regional_manager|+1": [
                    '张丽娟',
                    '刘小伟',
                    '邓璐舒',
                    '任上飞',
                ],
                // 部门名称
                "department|+1": [
                    '四川办事处',
                    '湖北办事处',
                    '广东办事处',
                    '河北办事处',
                ],
                // 业务员
                "salesman|+1": [
                    '杜辉',
                    '操云平',
                    '董细霞',
                    '霍凤莲',
                ],
                // 省份
                "province|+1": [
                    '四川省',
                    '湖北省',
                    '广东省',
                    '河北省',
                ],
                // 城市
                "city|+1": [
                    '成都市',
                    '孝感市',
                    '佛山市',
                    '承德市',
                ],
                // 流向
                "flow|+1": [
                    '商业流向',
                    '归还流向',
                    '借支流向',
                ],
                // 商业配送公司
                "dispatching|+1": [
                    '成都蓉风药械有限公司',
                    '湖北海王医药集团有限公司',
                    '天士力（佛山）医药有限公司',
                    '承德隆盛药业有限责任公司',
                ],
                // 备注
                "remark|+1": [
                    '-',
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

let drugflow = new DrugflowMock();
export const DrugflowRequest = {
    // 获取数据
    'GET /flow/drugflow': (req: MockRequest) => { 
        // debugger;
        return drugflow.list(req.queryString);
    },
    // 添加数据列表
    'POST /flow/drugflow/add': (req: MockRequest) => {
        console.log(drugflow);
    },
    // 查看
    'GEt /flow/drugflow/:id': (req: MockRequest) => {
        return drugflow.view(req.params.id);
    },
    // 保存数据
    'POST /flow/drugflow/:id': (req: MockRequest) => {
        drugflow.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /flow/drugflow': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            drugflow.remove(req.queryString.id);
        }
    },
};