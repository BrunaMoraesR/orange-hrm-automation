import type { Locator, Page } from '@playwright/test';

export type DashboardWidgetTitle =
  | 'Time at Work'
  | 'My Actions'
  | 'Quick Launch'
  | 'Buzz Latest Posts'
  | 'Employees on Leave Today'
  | 'Employee Distribution by Sub Unit'
  | 'Employee Distribution by Location';

const dashboardWidgetTitle: DashboardWidgetTitle[] = [
    'Time at Work',
    'My Actions',
    'Quick Launch',
    'Buzz Latest Posts',
    'Employees on Leave Today',
    'Employee Distribution by Sub Unit',
    'Employee Distribution by Location',
  ];

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Dashboard', exact: true });
  }

  widgetTitle(title: DashboardWidgetTitle): Locator {
    return this.page.getByText(title, { exact: true });
  }

  getListTitles(): DashboardWidgetTitle[] {
    return dashboardWidgetTitle;
  }
}
