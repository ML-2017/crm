import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SalerecordMockData extends BaseMock {

}
class SalerecordMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "approve|+1": [
                    "待审批",
                    "已审批",
                ],
                "factory|+1": [
                    "FS",
                    "SH",
                ],
                "version|+1": [
                  "版本：2 变更自 #5731",
                  "版本：2 变更自 #3099	",
                  "版本：2 变更自 #5358",
                  "版本：4 变更自 #6450",
                ],
                "department|+1": [
                    "四川办事处",
                    "广东办事处",
                    "湖南妇儿线",
                    "重庆办事处",
                ],
                "promoter_id_text|+1": [
                    "黎衡",
                    "林晓勇",
                    "刘继宜",
                    "刘娟",
                ],
                "regional_manager|+1": [
                    "刘颖",
                    "彭蓉",
                    "李晓梅",
                    "张立功",
                ],
                "salesman|+1": [
                    "11551 付珏",
                    "1284 王炳峰",
                    "14144 张海录",
                    "646 唐春华",
                ],
                "province|+1": [
                    "四川省",
                    "广东省",
                    "湖南省",
                    "贵州省",
                ],
                "city|+1": [
                    "巴中市",
                    "广州市",
                    "怀化市",
                    "贵阳市",
                ],
                "is_old|+1": [
                    false,
                    true,
                ],
                "need_flow|+1": [
                    false,
                    true,
                ],
                "customer_type|+1": [
                    "其他",
                ],
                "sale_level|+1": [
                    "一级",
                ],
                "customer_pattern|+1": [
                    "两票制",
                ],
                "memo|+1": [
                    "0",
                    "1",
                ],
                "record_date|+1": [
                    "2018-10-11",
                    "2018-10-12",
                    "2018-10-13",
                    "2018-10-14",
                ],
                "create_user|+1": [
                    "165 张丽娟",
                    "93 蒋艳丽",
                    "16 胡红兰",
                    "168 彭雪",
                ],
                "create_at|+1": [
                    "2018-12-03 19:57:26",
                    "2018-12-03 19:55:14",
                    "2018-12-03 16:30:39",
                    "2018-12-03 16:08:51",
                ],
                "update_user|+1": [
                    "张丽娟",
                    "蒋艳丽",
                    "胡红兰",
                    "彭雪",
                ],
                "updated_at|+1": [
                    "2018-11-29 14:11:37",
                    "2018-11-29 14:14:39",
                    "2018-11-29 14:09:56",
                    "2018-11-29 14:09:31",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let salerecord = new SalerecordMock();
export const SalerecordRequest = {
    // 获取数据
    'GET /marketing/salerecord': (req: MockRequest) => { 
        // debugger;
        return salerecord.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/salerecord/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/salerecord/:id': (req: MockRequest) => {
        return salerecord.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/salerecord/:id': (req: MockRequest) => {
        salerecord.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/selsalerecordereq': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            salerecord.remove(req.queryString.id);
        }
    },
};