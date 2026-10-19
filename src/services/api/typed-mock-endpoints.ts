/**
 * Type-safe Mock Endpoint Registry
 * Maps API endpoint paths to mock JSON file paths with compile-time types.
 * Unmatched endpoints are rejected at compile time, not at runtime.
 */

export type MockEndpointPath =
  | '/antd/products/top'
  | '/antd/products/categories'
  | '/antd/products'
  | '/antd/orders/recent'
  | '/antd/orders'
  | '/antd/sellers/top'
  | '/antd/sellers'
  | '/antd/projects'
  | '/antd/clients'
  | '/antd/tasks'
  | '/antd/campaign-ads'
  | '/antd/courses'
  | '/antd/recommended-courses'
  | '/antd/exams'
  | '/antd/study-statistics'
  | '/antd/community-groups'
  | '/antd/social-media-activities'
  | '/antd/social-media-stats'
  | '/antd/scheduled-posts'
  | '/antd/live-auctions'
  | '/antd/auction-creators'
  | '/antd/bidding-top-sellers'
  | '/antd/bidding-transactions'
  | '/antd/trucks'
  | '/antd/truck-deliveries'
  | '/antd/truck-delivery-requests'
  | '/antd/delivery-analytics'
  | '/antd/notifications'
  | '/antd/session-activity'
  | '/antd/timeline-activity'
  | '/antd/social-comments'
  | '/antd/channel-users'
  | '/antd/country-orders'
  | '/antd/campaigns'
  | '/antd/employees'
  | '/antd/faqs'
  | '/antd/pricing'
  | '/antd/pricings'
  | '/antd/license'
  | '/antd/licenses'
  | '/antd/patients'
  | '/antd/appointments'
  | '/antd/doctors'
  | '/antd/departments'
  | '/antd/invoices'
  | '/antd/expenses';

export const MOCK_FILE_MAP: Readonly<Record<MockEndpointPath, string>> = {
  '/antd/products/top': '/mocks/TopProducts.json',
  '/antd/products/categories': '/mocks/TopCategories.json',
  '/antd/products': '/mocks/TopProducts.json',
  '/antd/orders/recent': '/mocks/RecentOrders.json',
  '/antd/orders': '/mocks/RecentOrders.json',
  '/antd/sellers/top': '/mocks/TopSellers.json',
  '/antd/sellers': '/mocks/TopSellers.json',
  '/antd/projects': '/mocks/Projects.json',
  '/antd/clients': '/mocks/Clients.json',
  '/antd/tasks': '/mocks/TasksList.json',
  '/antd/campaign-ads': '/mocks/CampaignAds.json',
  '/antd/courses': '/mocks/Courses.json',
  '/antd/recommended-courses': '/mocks/RecommendedCourses.json',
  '/antd/exams': '/mocks/Exams.json',
  '/antd/study-statistics': '/mocks/StudyStatistics.json',
  '/antd/community-groups': '/mocks/CommunityGroups.json',
  '/antd/social-media-activities': '/mocks/SocialMedia.json',
  '/antd/social-media-stats': '/mocks/SocialMedia.json',
  '/antd/scheduled-posts': '/mocks/ScheduledPosts.json',
  '/antd/live-auctions': '/mocks/LiveAuction.json',
  '/antd/auction-creators': '/mocks/AuctionCreators.json',
  '/antd/bidding-top-sellers': '/mocks/BiddingTopSellers.json',
  '/antd/bidding-transactions': '/mocks/BiddingTransactions.json',
  '/antd/trucks': '/mocks/Trucks.json',
  '/antd/truck-deliveries': '/mocks/TruckDeliveries.json',
  '/antd/truck-delivery-requests': '/mocks/TruckDeliveryRequest.json',
  '/antd/delivery-analytics': '/mocks/DeliveryAnalytics.json',
  '/antd/notifications': '/mocks/Notifications.json',
  '/antd/session-activity': '/mocks/SessionActivity.json',
  '/antd/timeline-activity': '/mocks/TimelineActivity.json',
  '/antd/social-comments': '/mocks/SocialComments.json',
  '/antd/channel-users': '/mocks/ChannelUsers.json',
  '/antd/country-orders': '/mocks/CountryOrders.json',
  '/antd/campaigns': '/mocks/Campaigns.json',
  '/antd/employees': '/mocks/Employees.json',
  '/antd/faqs': '/mocks/Faqs.json',
  '/antd/pricing': '/mocks/Pricing.json',
  '/antd/pricings': '/mocks/Pricing.json',
  '/antd/license': '/mocks/License.json',
  '/antd/licenses': '/mocks/License.json',
  '/antd/patients': '/mocks/Patients.json',
  '/antd/appointments': '/mocks/Appointments.json',
  '/antd/doctors': '/mocks/Doctors.json',
  '/antd/departments': '/mocks/Departments.json',
  '/antd/invoices': '/mocks/Invoices.json',
  '/antd/expenses': '/mocks/Expenses.json',
} as const;

export function getMockFilePath(endpoint: MockEndpointPath): string {
  return MOCK_FILE_MAP[endpoint];
}

export function isKnownMockEndpoint(
  endpoint: string
): endpoint is MockEndpointPath {
  return endpoint in MOCK_FILE_MAP;
}
