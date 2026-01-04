import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface ReportXclbbMockData extends BaseMock {

}
class ReportXclbbMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|50-150": 100,
                // 仓库编码
                "storehouse_coding|+1": [
                    '02',
                    '03',
                ],
                // 仓库名称
                "storehouse_name|+1": [
                    '老厂成品1库',
                    '老厂成品2库',
                ],
                // 存货编码
                "extant_coding|+1": [
                    '21101004',
                    '21101005',
                ],
                // 存货代码
                "extant_code|+1": [
                    '21101004',
                    '21101005',
                ],
                // 存货名称
                "extant_name|+1": [
                    '小儿复方四维亚铁散',
                ],
                // 规格型号
                "specifications|+1": [
                    '10克/袋×8袋/盒×180盒/件',
                    '10*15*120',
                ],
                // 批号
                "number|+1": [
                    '140414',
                    '140415',
                ],
                // 存货分类编码
                "stock_type_code|+1": [
                    '21101',
                    '21102',
                ],
                // 存货分类名称
                "stock_type_name|+1": [
                    '小儿复方四维亚铁散',
                ],
                // 现存量数量
                "extant_num|+1": [
                    0,
                ],
                // 现存量件数
                "extant_piece|+1": [
                    0,
                ],
                // 可用量数量
                "usable_num|+1": [
                    0,
                ],
                // 可用量件数
                "usable_piece|+1": [
                    0,
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let reportXclbb = new ReportXclbbMock();
export const ReportXclbbRequest = {
    // 获取数据
    'GET /recognition/reportXclbb': (req: MockRequest) => { 
        return reportXclbb.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/reportXclbb/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/reportXclbb/:id': (req: MockRequest) => {
        return reportXclbb.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/reportXclbb/:id': (req: MockRequest) => {
        reportXclbb.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/reportXclbb': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            reportXclbb.remove(req.queryString.id);
        }
    },
};