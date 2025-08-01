interface ITimeType extends IBaseEntity {
    classPeriodMorning?: number,
    classPeriodAfternoon?: number,
    classPeriodEvening?: number,
    timeTypeDetails?: ITimeTypeDetail[]
}