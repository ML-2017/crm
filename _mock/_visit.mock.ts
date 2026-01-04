import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface VisitMockData extends BaseMock {

}
class VisitMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_name|+1": [
                    "王华",
                    "陈小岗",
                    "罗德玉",
                    "李正平",
                    "许荟",
                    "喻维琼",
                    "伍刚",
                    "赵丽萍",
                    "赵丽萍",
                    "吴志丘",
                ],
                "visit_date|+1": [
                  "2018-10-19",
                  "2018-10-16",
                  "2018-10-18",
                  "2018-10-11",
                  "2018-10-16",
                  "2018-09-28",
                  "2018-10-08",
                  "2018-08-03",
                  "2018-08-02",
                  "2018-08-01",
                ],
                "visit_form|+1": [
                    "出差",
                    "外出",
                    "外出",
                    "外出",
                    "出差",
                    "外出",
                    "出差",
                    "出差",
                    "电话",
                    "出差",
                ],
                "content|+1": [
                    "王华 13709008816，成都市医药工业有限公司，成都市金牛区兴科北路18号1栋1层、4栋1层，血塞通分散片50g*48s 价格29.13/11.5",
                    "陈小岗，13408210411，四川省铭杰药业有限公司，宜宾市高县文江镇陇子巷5号附4号，独一味颗粒4g*12d，价格18.3/5.5",
                    "罗德玉18228245286，四川贝尔康医药有限公司，成都市新都区中集大道66号B栋1、2、3楼，独一味颗粒 4g*12d 价格18.3/5.5",
                    "李正平18990989118 宜宾致远药业有限公司，四川省宜宾市翠屏区南岸七星路东段4号，止血宁胶囊0.5g*24s 底价5.5",
                    "许荟15928408925成都法和药业集团有限公司，头孢克肟片0.1g*12s价格15.3/5.2，操作中国五冶集团有限公司医院",
                    "四川华仓药业有限公司 喻维琼 18080183788，成都市新都区大丰街道蓉北大道85号，二维亚铁颗粒5g*12d 价格5.8元",
                    "上个月出差拜访永州凯程采购陈利娟，以前是湖南恒康连锁大药房股份有限公司，操作新田县人民医院院内便民药房。对金刚藤比较感兴趣，回来后邮寄了5盒样品试用。今天电话过来确定可以操作新田县人民医院便民药房。这次先从恒康走，同时办理永州凯程的首营资料，下次转到凯程",
                    "已经确定合作赖氨酸，保证金沟通1万元，签订协议后，开单发货。",
                    "拜访赵丽萍，于占河于总胡老婆，于总之前是葵花二部省总，团队有62人，对我们赖氨酸比较感兴趣，后续调查市场后回复。",
                    "拜访吴志丘，沟通了解产品操作情况，做了我们赖氨酸，四维和葡钙，都是做农垦疾控的，疾控改革，医生没处方权，现在基本没怎么销。现在他做了几家民营医院，手上有黄芪精口服液做第三终端。介绍我们可以操作第三终端的产品，意向金英，舒尔经，说金英他有几家私人医院能做。介绍现在操作模式，底价其不愿交保证金，让其高开高返，按照两票模式操作，说再具体考虑落实下。金英报9.5，舒尔经10，说舒尔经价格偏高，做不起量。这两个产品具体再落实下。",
                ],
                "is_returned|+1": [
                    0,
                    1,
                ],
                "return_task|+1": [
                    "经销商申请表",
                    "经销商申请表",
                    "经销商申请表",
                    "经销商申请表",
                    "经销商申请表",
                    "经销商申请表",
                    "新田县人民医院",
                    "确定赖氨酸的合作",
                    "赖氨酸",
                    "产品销售情况",
                ],
                "created_user|+1": [
                    "邹飞",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "张丽娟",
                    "贾琴",
                    "赵晓旭",
                    "金涛（三终端）",
                    "金涛（三终端）",
                ],
                "updated_user|+1": [
                    "邹飞",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "贾琴",
                    "张丽娟",
                    "贾琴",
                    "赵晓旭",
                    "金涛（三终端）",
                    "金涛（三终端）",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let visit = new VisitMock();
export const visitRequest = {
    // 获取数据
    'GET /marketing/visit': (req: MockRequest) => { 
        // debugger;
        return visit.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/visit/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/visit/:id': (req: MockRequest) => {
        return visit.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/visit/:id': (req: MockRequest) => {
        visit.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/visit': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            visit.remove(req.queryString.id);
        }
    },
};