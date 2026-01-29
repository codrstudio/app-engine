export interface ComponentMeta {
  name: string;
  module: string;
  path: string;
  type: string;
  description: string;
}

export abstract class BaseRegistry<T extends ComponentMeta> {
  protected components = new Map<string, T>();
  protected readonly typeName: string;

  constructor(typeName: string) {
    this.typeName = typeName;
  }

  register(component: T): void {
    if (this.components.has(component.name)) {
      throw new Error(
        `${this.typeName} "${component.name}" already registered`,
      );
    }
    this.validate(component);
    this.components.set(component.name, component);
  }

  get(name: string): T | undefined {
    return this.components.get(name);
  }

  has(name: string): boolean {
    return this.components.has(name);
  }

  getAll(): T[] {
    return [...this.components.values()];
  }

  getByModule(module: string): T[] {
    return this.getAll().filter((c) => c.module === module);
  }

  getModules(): string[] {
    return [...new Set(this.getAll().map((c) => c.module))];
  }

  search(query: string): T[] {
    const q = query.toLowerCase();
    return this.getAll().filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }

  get size(): number {
    return this.components.size;
  }

  protected validate(_component: T): void {
    // Override in subclasses
  }
}
