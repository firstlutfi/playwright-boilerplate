
import { APIRequestContext } from '@playwright/test';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export class UsersApi {
  constructor(
    private readonly request: APIRequestContext
  ) {}

  async getUser(id: number) {
    return this.request.get(`/users/${id}`);
  }

  async createUser(payload: {
    name: string;
    username: string;
    email: string;
  }) {
    return this.request.post('/users', {
      data: payload,
    });
  }
}
