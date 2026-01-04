import { Pipe, PipeTransform } from '@angular/core';

// 千分符转换
@Pipe({ name: 'formatCash' })
export class FormatCashPipe implements PipeTransform {
    transform(value: string|number, bool: boolean = true): string | number {
        let v = 0;
        if (!!value) {
            v = typeof value === 'string' ? parseFloat(value) : value;
        }
        return bool ? v.toLocaleString() : v;
    }
}
