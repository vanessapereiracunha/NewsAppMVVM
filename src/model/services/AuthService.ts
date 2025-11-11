import User from "../entities/User";

export default class AuthService {
  async login(email: string, password: string): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 1000)); 
    if (email !== "teste@1.com" || password !== "123") {
      throw new Error("Credenciais inválidas");
    }
    return {
      uID: "1",
      userName: "user1",
    };
  }
}