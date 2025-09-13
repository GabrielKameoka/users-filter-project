import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dashIfEmp'
})
export class DashIfEmpPipe implements PipeTransform {

  transform(value: any): string | any {
    const IF_EMP = value === undefined || value === null || value === '';

    if(IF_EMP){
      return '-'
    }

    return value;
  }
  

}
