import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PricereqMockData extends BaseMock {

}
class PricereqMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_name|+1": [
                    "徐进荣",
                    "张彬",
                    "邹晓林",
                    "罗德玉",
                    "朱一珍",
                ],
                "goods_name|+1": [
                  "(1133) 三花接骨散",
                  "(41) 奥美拉唑肠溶片",
                  "(738) 龙血竭散",
                  "(735) 舒尔经胶囊",
                  "(341) 蒙脱石散",
                ],
                "spec|+1": [
                    "5g/袋×4袋/小盒×210盒/箱",
                    "20mg×14片/板×2板/盒×400盒/件",
                    "1.2g×20袋/盒×360盒/件",
                    "0.5g×10粒/板×2板/盒×300盒/件",
                    "5g/袋×4袋/小盒×210盒/箱",
                ],
                "manufacturer|+1": [
                    "SH",
                    "FS",
                    "BD",
                ],
                "price_type|+1": [
                    "普通",
                    "普通",
                    "普通",
                    "普通",
                    "普通",
                ],
                "price|+1": [
                    "318.400",
                    "3.800",
                    "11.500",
                    "9.500",
                    "70.000",
                ],
                "deal_price|+1": [
                    "70.000",
                    "3.800",
                    "11.500",
                    "9.500",
                    "70.000",
                ],
                "approve|+1": [
                    "已审批",
                    "待审批",
                    "审批中",
                ],
                "price_expire|+1": Mock.mock('@date()'),
                "memo|+1": [
                    "暂无说明",
                    "暂无说明",
                    "暂无说明",
                    "暂无说明",
                    "暂无说明",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let pricereq = new PricereqMock();
export const pricereqRequest = {
    // 获取数据
    'GET /marketing/pricereq-list': (req: MockRequest) => { 
        // debugger;
        return pricereq.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/pricereq-list/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/pricereq-view/:id': (req: MockRequest) => {
        return pricereq.view(parseInt(req.params.id));
    },
    // 保存数据
    'POST /marketing/pricereq-save/:id': (req: MockRequest) => {
        pricereq.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/pricereq-remove/:id': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            pricereq.remove(req.queryString.id);
        }
    },
};