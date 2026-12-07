
import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {
    this.page = page;

    this.todoInput = page.getByPlaceholder(
      'What needs to be done?'
    );

    this.todoItems = page.getByTestId('todo-item');
  }

  async open() {
    await this.page.goto('/todomvc');
  }

  async addTodo(todo: string) {
    await this.todoInput.fill(todo);
    await this.todoInput.press('Enter');
  }

  async completeTodo(todo: string) {
    const todoItem = this.todoItems.filter({
      hasText: todo,
    });

    await todoItem.getByRole('checkbox').check();
  }

  async expectTodoVisible(todo: string) {
    await expect(
      this.todoItems.filter({ hasText: todo })
    ).toBeVisible();
  }

  async expectTodoCompleted(todo: string) {
    const todoItem = this.todoItems.filter({
      hasText: todo,
    });

    await expect(todoItem).toHaveClass(/completed/);
  }
}
