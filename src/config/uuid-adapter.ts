import { v4 as uuidv4 } from "uuid";

export class UuidAdapter {
  public static uuid(): string {
    return uuidv4();
  }
}
