import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface deptGoodsMockData extends BaseMock {

}
class DeptGoodsMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "no|1-100": 100,
                "id|50-150": 100,
                "name|+1": [
                  "金刚藤分散片",
                  "铝碳酸镁咀嚼片",
                  "阿德福韦酯片",
                  "野木瓜胶囊",
                  "复方苦木消炎分散片",
                  "三花接骨散",
                ],
                "dept_name|+1": [
                    "医院事业部",
                    "总代事业部",
                    "医院事业部",
                    "第三终端",
                    "第三终端",
                    "医院事业部",
                ],
                "type|+1": [
                    "0.5g×12片/板×2板/盒×300盒/件",
                    "500mg×9片/板×2板/盒×400盒/件",
                    "10mg/片×10片/板×1板/盒×240盒/件",
                    "0.45g×12粒/板×3板/盒×400盒/件",
                ],
                "factory|+1": [
                    "FS",
                    "SH",
                    "BD",
                ],
                "base_price|+1": [
                    "4.000",
                    "2.750",
                    "6.000",
                    "70.000",
                ],
                "ref_price|+1": [
                    "4.000",
                    "2.750",
                    "6.000",
                    "70.000",
                ],
                "ref_price_point|+1": [
                    "400",
                    "270",
                    "590",
                    "650",
                ],
                "point_type|+1": [
                    "非定额分值",
                    "定额分值 440",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let deptGoods = new DeptGoodsMock();
export const deptgoodsRequest = {
    // 获取数据
    'GET /basis/dept-goods': (req: MockRequest) => { 
        // debugger;
        return deptGoods.list(req.queryString);
    },
    // 添加数据列表
    'POST /basis/dept-goods/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/dept-goods/:id': (req: MockRequest) => {
        return deptGoods.view(req.params.id);
    },
    // 保存数据
    'POST /basis/dept-goods/:id': (req: MockRequest) => {
        deptGoods.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/dept-goods': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            deptGoods.remove(req.queryString.id);
        }
    },
};