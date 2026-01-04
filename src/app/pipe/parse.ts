import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'parsefloat' })
export class ParsefloatPipe implements PipeTransform {
    transform(value: string, tofixed?: number): number | string {
        const attr = []; let fixedNum = null;
        if (value || typeof value === 'string' || typeof value === 'number') {
            if (!!tofixed) {
                for (let i = 0; i < value.toString().split('.')[1].length; i++) {
                    attr.push(value.toString().split('.')[1][i]);
                }
                attr.reverse();
                for (let k = 0; k < attr.length; k++) {
                    if (attr[k] != 0) {
                        fixedNum = attr.length - k;
                        break;
                    }
                }
            }
            return tofixed ? parseFloat(value).toFixed(fixedNum > tofixed ? fixedNum : tofixed) : parseFloat(value);
        }
    }
}

@Pipe({ name: 'parseint' })
export class ParseIntPipe implements PipeTransform {
    transform(value: string ): number {
        if (value || typeof value === 'string' || typeof value === 'number') {
            return parseInt(value);
        }
    }
}

