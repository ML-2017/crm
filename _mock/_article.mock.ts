import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

class ArticleMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 标题
                "title|+1": [
                    '结算时流向无法关联可能原因',
                    '结算单中备案表匹配规则',
                    '结算时发货单选择不出来可能原因',
                    '货款核销',
                    '基础信息同步（每天）',
                ],
                // 简述
                "desc|+1": [
                    '是否生成了正式流向，根据销售单号在正式流向中可查看；结算单关联的“备案表对应的终端”与“正式流向中终端”不一致，根据结算关联的备案表行号，查看备案表终端ID与流向终端ID是否一致',
                ],
                // 排序
                "widget|50-100": 100,
                // 分类
                "type|+1": 50,
                // 部门名称
                "内容": [
                    '是否生成了正式流向，根据销售单号在正式流向中可查看；结算单关联的“备案表对应的终端”与“正式流向中终端”不一致，根据结算关联的备案表行号，查看备案表终端ID与流向终端ID是否一致'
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

let article = new ArticleMock();
export const ArticleRequest = {
    // 获取数据
    'GET /article/list': (req: MockRequest) => { 
        return article.list(req.queryString);
    },
    // 添加数据列表
    'POST /article/add': (req: MockRequest) => {
        console.log(article);
    },
    // 查看
    'GEt /article/:id': (req: MockRequest) => {
        return article.view(req.params.id);
    },
    // 保存数据
    'POST /save/:id': (req: MockRequest) => {
        article.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /article/remove': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            article.remove(req.queryString.id);
        }
    },
};