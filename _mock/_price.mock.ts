import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PriceMockData extends BaseMock {

}
class PriceMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_name|+1": [
                    "6335 唐坤",
                    "6335 唐坤",
                    "6335 唐坤",
                    "6335 唐坤",
                ],
                "good_name|+1": [
                  "620 奥硝唑片",
                  "620 奥硝唑片",
                  "620 奥硝唑片",
                  "620 奥硝唑片",
                ],
                "spec|+1": [
                    "0.25g×12片/板×2板/盒×400盒/件",
                    "0.25g×12片/板×2板/盒×400盒/件",
                    "0.25g×12片/板×2板/盒×400盒/件",
                    "0.25g×12片/板×2板/盒×400盒/件",
                ],
                "manufacture|+1": [
                    "FS",
                    "FS",
                    "FS",
                    "FS",
                ],
                "application|+1": [
                    "47.00",
                    "56.00",
                    "45.00",
                    "38.00",
                    "28.00",
                ],
                "account|+1": [
                    "47.00",
                    "56.00",
                    "45.00",
                    "38.00",
                    "28.00",
                ],
                "basis|+1": [
                    "47.00",
                    "56.00",
                    "45.00",
                    "38.00",
                    "28.00",
                ],
                "price_type|+1": [
                    "普通",
                ],
                "create_user|+1": [
                    "张博",
                    "贾琴",
                    "贾琴",
                    "张丽娟",
                    "贾琴",
                    "赵晓旭",
                ],
                "update_user|+1": [
                    "何红",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "张丽娟",
                ],
                "updatedAt|+1": [
                    "2018-11-27 17:17:10",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let price = new PriceMock();
export const priceRequest = {
    // 获取数据
    'GET /marketing/price': (req: MockRequest) => { 
        return price.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/price/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/price/:id': (req: MockRequest) => {
        return price.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/price/:id': (req: MockRequest) => {
        price.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/price': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            price.remove(req.queryString.id);
        }
    },
};