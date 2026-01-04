import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface customContactMockData extends BaseMock {

}
class CustomContactMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_id|+1": [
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
                "region|+1": [
                  "广东省 - 湛江市",
                  "江西省 - 赣州市",
                  "广东省 - 深圳市",
                  "湖南省 - 长沙市",
                  "山东省 - 青岛市",
                  "湖南省 - 长沙市",
                  "安徽省 - 合肥市",
                  "浙江省 - 嘉兴市",
                  "江苏省 - 宿迁市",
                  "四川省 - 宜宾市",
                ],
                "business_type|+1": [
                    "广东省",
                    "江西省",
                    "广东省",
                    "湖南省",
                    "山东省",
                    "湖南省",
                    "安徽省",
                    "浙江省",
                    "江苏省",
                    "四川省",
                ],
                "duty|+1": [
                    "收货人",
                    "文员",
                    "业务员",
                    "收货人",
                    "文员",
                    "收货人",
                    "业务员",
                    "收货人",
                    "收货人",
                    "文员",
                ],
                "name|+1": [
                    "广东金安医药发展有限公司",
                    "江西仁济医药有限公司",
                    "广东国翔药业有限公司",
                    "湖南星城医药有限公司",
                    "青岛同方药业连锁有限公司",
                    "张红清",
                    "安徽新东方医药有限责任公司",
                    "嘉兴盛康医药有限公司",
                    "江苏恒泰药业",
                    "四川天伦药业",
                ],
                "mobile|+1": [
                    "13702682253",
                    "18770589552",
                    "15013659789",
                    "0731-85656022/15111224859",
                    "13210226297",
                    "13874997569",
                    "0551-63818624",
                    "0573-82652267",
                    "18951372467",
                    "0831-3180888",
                ],
                "address|+1": [
                    "广东省湛江市开发区人民大道中39号湛江市龍科商贸有限公司",
                    "江西省樟树市仁和路8号",
                    "深圳",
                    "湖南省长沙市",
                    "青岛市城阳区204国道58号（山东省工艺品进出口集团仓储一公司院内）",
                    "湖南省长沙市",
                    "安徽省合肥市经济技术开发区合肥医药健康产业园3号楼",
                    "嘉兴市城南经济开发区成吉路50号",
                    "深圳",
                    "湖南省长沙市",
                ],
                "post_address|+1": [
                    "湖南省长沙市韶山南路131号201室",
                    "湖南省长沙市岳麓区桐梓坡西路229号麓谷国际工业园A6栋207",
                    "湖南省长沙市韶山南路131号201室",
                    "湖南省长沙市岳麓区桐梓坡西路229号麓谷国际工业园A6栋207",
                    "湖南省长沙市韶山南路131号201室",
                    "湖南省长沙市岳麓区桐梓坡西路229号麓谷国际工业园A6栋207",
                    "湖南省长沙市韶山南路131号201室",
                    "湖南省长沙市岳麓区桐梓坡西路229号麓谷国际工业园A6栋207",
                    "湖南省长沙市韶山南路131号201室",
                    "湖南省长沙市岳麓区桐梓坡西路229号麓谷国际工业园A6栋207",
                ],
                "created_user|+1": [
                    "易晶",
                    "李玉兰1",
                    "张伟清",
                    "朱丹",
                    "韩冠杰",
                    "吴蓉",
                    "俞瑶环",
                    "俞瑶环",
                    "王扬钢",
                    "王扬钢",
                ],
                "updated_user|+1": [
                    "易晶",
                    "李玉兰1",
                    "张伟清",
                    "朱丹",
                    "韩冠杰",
                    "吴蓉",
                    "俞瑶环",
                    "俞瑶环",
                    "王扬钢",
                    "王扬钢",
                ],
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let customContact = new CustomContactMock();
export const customContactRequest = {
    // 获取数据
    'GET /marketing/custom-contact/list': (req: MockRequest) => { 
        // debugger;
        return customContact.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/custom-contact/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/custom-contact/:id': (req: MockRequest) => {
        return customContact.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/custom-contact/:id': (req: MockRequest) => {
        customContact.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/custom-contact': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            customContact.remove(req.queryString.id);
        }
    },
};