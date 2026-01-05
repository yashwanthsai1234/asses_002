export interface User {
  id: number;
  email: string;
  password: string;
  created_at: string;
}

export interface CreateUserInput {
  email: string;
  password: string;
}
