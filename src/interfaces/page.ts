export interface IPage extends IBaseEntity {
  order: number;
  groupOrder: number;
  modifiedWhen: string;
  modifiedBy: number;
  modifiedFullName: string;
}