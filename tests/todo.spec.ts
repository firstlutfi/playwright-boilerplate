
import { test } from '@playwright/test';
import { TodoPage } from '../src/pages/todo.page';

test.describe('Todo application', () => {
  test('user can add and complete a todo', async ({ page }) => {
    const todoPage = new TodoPage(page);

    await todoPage.open();

    const todo = 'Prepare for Toptal interview';

    await todoPage.addTodo(todo);

    await todoPage.expectTodoVisible(todo);

    await todoPage.completeTodo(todo);

    await todoPage.expectTodoCompleted(todo);
  });
});
