export interface CreateTableOptions {
  base: number;
  limit?: number;
}

export interface CreateTableUseCase {
  execute: ({ base, limit }: CreateTableOptions) => string;
}

export class CreateTable implements CreateTableUseCase {
  constructor() {
    // Dependency injection
  }

  execute({ base, limit = 10 }: CreateTableOptions) {
    let result = ""
    for (let i = 1; i <= limit; i++) {
      result += `${base} x ${i} = ${base * i}\n`;
    }

    return result;
  }
}