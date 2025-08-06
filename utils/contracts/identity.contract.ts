import { Role } from "../../user/enums/role.enums";
import { IEvent } from "../types/core/event";

export class UserCreated implements IEvent {
  id!: string;
  email!: string;
  name!: string;
  isEmailVerified!: boolean;
  role!: Role;
  status!: boolean;
  createdAt!: Date;
  updatedAt?: Date;

  constructor(partial?: Partial<UserCreated>) {
    Object.assign(this, partial);
  }
}

export class UserDeleted implements IEvent {
  id!: string;
  email!: string;
  name!: string;
  isEmailVerified!: boolean;
  role!: Role;
  status!: boolean;
  createdAt!: Date;
  updatedAt?: Date;

  constructor(partial?: Partial<UserDeleted>) {
    Object.assign(this, partial);
  }
}

export class UserUpdated implements IEvent {
  id: string;
  email: string;
  name: string;
  isEmailVerified: boolean;
  role: Role;
  status: boolean;
  createdAt: Date;
  updatedAt?: Date;

  constructor(partial?: Partial<UserUpdated>) {
    Object.assign(this, partial);
    this.id = partial?.id ?? "";
    this.email = partial?.email ?? "";
    this.name = partial?.name ?? "";
    this.isEmailVerified = partial?.isEmailVerified ?? false;
    this.status = partial?.status ?? false;
    this.role = partial?.role ?? Role.USER;
    this.createdAt = partial?.createdAt ?? new Date();
    this.updatedAt = partial?.updatedAt;
  }
}
