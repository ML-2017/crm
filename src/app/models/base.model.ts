export class BaseModel {
    protected data: any;

    constructor(data: any) {
        this.data = data;
    }

    /**
     * 数据加载
     */
    load() {
        this.executeFun();
    }

    executeFun(): void {}
}
