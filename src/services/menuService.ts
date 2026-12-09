export interface MenuItem {
    sortOrder: number;
    name: string;
    iconClass: string;
    subMenuItems?: MenuItem[];
    path?: string;
}

export class MenuService {
    private readonly menuItems: MenuItem[] = [
        {
            sortOrder: 1,
            name: 'Dashboard',
            iconClass: 'bi bi-grid-1x2',
            path: '/dashboard'
        },

        {
            sortOrder: 10,
            name: 'Calendar',
            iconClass: 'bi bi-calendar3',
            path: '/calendar/Calendar'
        },

        {
            sortOrder: 20,
            name: 'Members',
            iconClass: 'bi bi-people',
            subMenuItems: [
                {
                    sortOrder: 21,
                    name: 'All Members',
                    iconClass: 'bi bi-people',
                    path: '/members/MembersList',
                },
                {
                    sortOrder: 22,
                    name: 'Attendance',
                    iconClass: 'bi bi-calendar-check',
                    path: '/attendance/MembersAttendance',
                },
                {
                    sortOrder: 23,
                    name: 'Add Member',
                    iconClass: 'bi bi-person-plus',
                    path: '/members/MembersForm',
                },
                {
                    sortOrder: 24,
                    name: 'Visitors',
                    iconClass: 'bi bi-person-lines-fill',
                },
                {
                    sortOrder: 25,
                    name: 'Archives',
                    iconClass: 'bi bi-archive',
                    path: '/members/MembersArchives',
                },
                {
                    sortOrder: 26,
                    name: 'Reports',
                    iconClass: 'bi bi-file-earmark-text',
                    path:'/attendance/MembersAttendanceReport'
                },
            ]
        }

    ];

    private findMenuItem(sortOrder: number): MenuItem | undefined {
        const findInItems = (items: MenuItem[]): MenuItem | undefined =>
            items.reduce<MenuItem | undefined>((match, item) => {
                if (match) return match;
                if (item.sortOrder === sortOrder) return item;
                return item.subMenuItems
                    ? findInItems(item.subMenuItems)
                    : undefined;
            }, undefined);

        return findInItems(this.menuItems);
    }

    getMenuItems(): MenuItem[] {
        return this.menuItems;
    }

    dashboard(sortOrder: number): MenuItem {
        return this.findMenuItem(sortOrder) ?? this.menuItems[0];
    }

    members(sortOrder: number): MenuItem {
        return this.findMenuItem(sortOrder) ?? this.menuItems[1];
    }

}

export default MenuService;