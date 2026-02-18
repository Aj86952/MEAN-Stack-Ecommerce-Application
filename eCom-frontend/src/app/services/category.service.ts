import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroments/enviroment';
import { Category } from '../types/category-types';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  getCatagories(): Observable<any> {
    // return this.http.get(`http://localhost:3000/category`);
    return this.http.get<Category[]>(enviroment.apiUrl + '/category');
  }

  addCategory(data: Category) {
    return this.http.post(enviroment.apiUrl + '/category', data);
  }

  getCategoryById(id: any) {
    return this.http.get<Category>(enviroment.apiUrl + `/category/${id}`);
  }

  updateCategory(id: any, data: Category) {
    return this.http.put(enviroment.apiUrl + `/category/${id}`, data);
  }

  deleteCategory(id: any) {
    console.log("deleteCategory id", id);
    return this.http.delete(enviroment.apiUrl + `/category/${id}`);
  }
}
