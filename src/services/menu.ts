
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
            iconClass: 'fa fa-dashboard',
            path: '/dashboard'
        },

        {
            sortOrder: 20,
            name: 'Members',
            iconClass: 'fa fa-users',subMenuItems: [
                {
                    sortOrder: 21,
                    name: 'All Members',
                    iconClass: 'fa fa-users',
                    path: '/members/MembersList',
                },
                {
                    sortOrder: 22,
                    name: 'Attendance',
                    iconClass: 'fa-solid fa-calendar-check',
                    path: '/attendance/MembersAttendance',
                },
                {
                    sortOrder: 23,
                    name: 'Add Member',
                    iconClass: 'fa fa-user-plus',
                    path: '/members/MembersForm',
                },
                {
                    sortOrder: 24,
                    name: 'Visitors',
                    iconClass: 'fa-solid fa-user-group',
                },
                {
                    sortOrder: 25,
                    name: 'Archives',
                    iconClass: 'fa-solid fa-archive',
                },
                {
                    sortOrder: 26,
                    name:'Reports',
                    iconClass: 'fa-solid fa-file-lines',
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
