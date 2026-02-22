import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'exclamacion',
  standalone: true
})
export class ExclamacionPipe implements PipeTransform {
  transform(value: string): string {
    return value + '!!!';
  }
}