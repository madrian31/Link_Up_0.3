
export interface CalendarEventCategory {
    id:string,
    name:string,
    iconClass:string
}

export type CalendarEventCategoryInput = Omit<CalendarEventCategory, "id">;