
export interface CalendarEventCategory {
    id:string,
    name:string
}

export type CalendarEventCategoryInput = Omit<CalendarEventCategory, "id">;