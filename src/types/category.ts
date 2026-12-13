
export interface CalendarEventCategoryTypes {
    id:string,
    name:string,
    iconClass:string
}

export type CalendarEventCategoryInput = Omit<CalendarEventCategoryTypes, "id">;