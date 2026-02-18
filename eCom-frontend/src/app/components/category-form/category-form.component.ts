import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss',
})
export class CategoryFormComponent {
  // public categoryName: any = '';
  // public categoryService = Inject(CategoryService);
  public data: any = { name: '' };
  public categoryId: any = '';
  public isEdit: boolean = false;

  constructor(
    private categoryService: CategoryService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categoryId = this.activatedRoute.snapshot.params['id'];
    console.log('this.categoryId ', this.categoryId);
    this.getCategory(this.categoryId);
  }

  addCategoryDetails() {
    this.categoryService.addCategory(this.data).subscribe(
      (res: any) => {
        console.log('addCategoryDetails res', res);
      },
      (err: any) => {
        console.log('addCategoryDetails err', err);
      }
    );
  }

  getCategory(id: any) {
    this.categoryService.getCategoryById(id).subscribe(
      (res: any) => {
        console.log('getCategory res', res);
        if (res) {
          this.data.name = res.data.name;
          this.isEdit = true;
        }
      },
      (err: any) => {
        console.log('getCategory err', err);
      }
    );
  }

  updateCategoryDetails() {
    this.categoryService.updateCategory(this.categoryId, this.data).subscribe(
      (res: any) => {
        if (res) {
          console.log('updateCategoryDetails res', res);
        }
      },
      (err: any) => {
        console.log('updateCategoryDetails err', err);
      }
    );
  }
}
