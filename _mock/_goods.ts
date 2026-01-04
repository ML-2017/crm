import { MockRequest, MockStatusError } from '@delon/mock';

interface goodsIntreface {
    id: number,
    name: string,
    spec: string,
    pack: number,
    unit: string,
    cess: number,
    manufacturer: string,
    remarks: string,
    status: boolean,
} 

class Goods {
    private data: goodsIntreface[];
    constructor(data) {
        this.data = data;
    }

    getData() {
        return this.data;
    }

    set setData(item: goodsIntreface) {
        this.data.push(item);
    }

    add() {}

    edit(item) {}

    save(item) {}

    remove(id) {}
}
let data: goodsIntreface[] = [];
const arr = [true, false];
for(let i=0; i< 100; i++) {
    let id: number = i;
    data.push(<goodsIntreface>{
        id: id,
        name: `小儿四维葡钙颗粒${i}`,
        spec: `3g/袋×10袋/盒×180盒/件${i}`,
        pack: 180 + i,
        unit: '盒',
        cess: 0.16,
        manufacturer: 'FS',
        remarks: '180盒/件',
        status: arr[Math.floor(Math.random()*arr.length)],
    });
}
let goodsInstance  = new Goods(data);

export const goodsList = {
    // 获取数据
    'GET /basis/goods': () => {
        return goodsInstance.getData();
    },
    // 获取数据
    'GET /basis/goods/edit/:id': (req: MockRequest) => {
        return goodsInstance.edit(req.params.id);
    },
    // 添加数据列表
    'POST /basis/goods/add': (req: MockRequest) => {
        console.log(req);
    },
    // 保存数据
    'POST /basis/goods/save': (req: MockRequest) => {
        goodsInstance.save(req.body);
    },
    // 删除数据
    'POST /basis/goods/remove': (req:MockRequest) => {
        if(req.body && req.body.id) {
            goodsInstance.remove(req.body.id);
        }
    },
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};