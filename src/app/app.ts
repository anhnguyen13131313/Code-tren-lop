import { Component, signal, computed } from '@angular/core';
import { MOCK_RECIPES } from './mock-recipes';
import { RecipeModel } from './models';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('My Recipe Box demo');
  protected readonly congThuc = signal<RecipeModel>(MOCK_RECIPES[0]);
  protected readonly amLuong = signal<number>(1);
  protected log1(): void {
    this.congThuc.set(MOCK_RECIPES[0])
  }

  protected log2(): void {
    this.congThuc.set(MOCK_RECIPES[1])

  }

  protected tang(): void {
    this.amLuong.update((amLuong) => amLuong + 1);
  }

  protected giam(): void {
    if (this.amLuong() <= 1) {
      this.amLuong.set(1);
      return;
    }
    this.amLuong.update((amLuong) => amLuong - 1);
  }

  protected readonly adjustedIngredients = computed(() =>
    this.congThuc().ingredients.map((ingredient) => ({
      ...ingredient,
      quantity: ingredient.quantity * this.amLuong(),
    }))
  )
}

