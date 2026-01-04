import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface PostCostsummaryData extends BaseMock {

}
class PostCostsummaryMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|1-100": 100,
                "dept|+1": [
                    "董事长办公室",
                    "总经理办公室",
                    "投资中心",
                    "运营管理部",
                    "审计部",
                    "人力资源部",
                    "行政部",
                    "临床部",
                    "证券部",
                    "研发中心",
                    "财务中心",
                    "工程中心",
                    "质量部",
                    "生产中心",
                    "营销中心",
                    "外派部",
                    "博士后工作部",
                    "方盛利普",
                    "百俊医疗",
                    "恒兴医药",
                    "方盛医疗",
                    "暨大基因",
                    "三花制药",
                    "湘雅制药",
                    "云南金乌",
                ],
                "name|+1": [
                  "胡群丰",
                  "温小荣",
                  "陈俊宇",
                  "杨毅",
                  "王翠红",
                  "王扬钢",
                  "梅培强",
                  "王振平",
                  "郑峰",
                  "罗晓林",
                ],
                "num|+1": [
                  Math.round(Math.random() * 222),
                ],
                "price|+1": [
                  Math.round(Math.random() * 2221),
                ],
                // 创建人
                "creator": {
                    id: 963,
                    name: "陈星",
                    position: "系统管理员",
                    dept_name: "营销中心",
                },
                // 最后更新人
                "updater": {
                    id: 963,
                    name: "陈星",
                    position: "系统管理员",
                    dept_name: "营销中心",
                },
                "created_at|+1": [
                    Math.round(Math.random() * 221),
                ],
                "updated_at|+1": Mock.mock('@date'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let post = new PostCostsummaryMock();
export const PostCostsummaryRequest = {
    // 获取数据
    'GET /post/costsummary': (req: MockRequest) => { 
        return post.list(req.queryString);
    },
    // 添加数据列表
    'POST /post/costsummary/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /post/costsummary/:id': (req: MockRequest) => {
        return post.view(req.params.id);
    },
    // 保存数据
    'POST /post/costsummary/:id': (req: MockRequest) => {
        post.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /post/costsummary': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            post.remove(req.queryString.id);
        }
    },
};