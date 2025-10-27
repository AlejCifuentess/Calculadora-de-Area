// Storage interface for future enhancements
export interface IStorage {
  // Add CRUD methods as needed
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialize storage
  }
}

export const storage = new MemStorage();
