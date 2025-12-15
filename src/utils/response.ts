export class ResponseMessages {
  constructor(resource: string, operation?: string) {
    this.resource = resource;
    this.operation = operation;
  }

  public readonly resource: string;
  public readonly operation?: string;

  create() {
    return `${this.resource} created`;
  }

  fetch() {
    return `${this.resource} fetched`;
  }

  list() {
    return `${this.resource} list`;
  }

  update() {
    return `${this.resource} updated`;
  }

  delete() {
    return `${this.resource} deleted`;
  }

  notFound() {
    return `${this.resource} not found`;
  }

  noAuth() {
    return `Unauthorized`;
  }

  success() {
    return `${this.operation} successful`;
  }

  fail() {
    return `${this.operation} failed`;
  }

  process() {
    return `${this.operation} processing`;
  }
}
