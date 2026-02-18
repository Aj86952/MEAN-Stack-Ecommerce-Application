import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../types/category-types';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss',
})
export class CategoryComponent {
  public categoryList: Category[] = [];
  public selectedCategoryId: any = '';

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.getCategoryData();
  }

  getCategoryData() {
    this.categoryService.getCatagories().subscribe(
      (res: any) => {
        if (res) {
          this.categoryList = res.data;
          console.log('this.categoryList', this.categoryList);
        }
      },
      (err: any) => {
        console.log('getCategoryData err', err);
      }
    );
  }

  removeCategory(id: any) {
    this.categoryService.deleteCategory(id).subscribe(
      (res: any) => {
        console.log('removeCategory res', res);
        document.getElementById("closeModalBtn")?.click();
        window.location.reload();
      },
      (err: any) => {
        console.log('removeCategory err', err);
      }
    );
  }
}
