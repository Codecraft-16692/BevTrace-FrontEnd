export const environment = {
  production: true,

  // Base API URL
  serverBasePath: 'https://bevtrace-backend-production-fcb0f88f.up.railway.app/api/v1',

  // IAM
  usersEndpointPath: '/users',
  rolesEndpointPath: '/roles',

  // Inventory
  inventoryProductsEndpointPath: '/products',
  inventoryZonesEndpointPath: '/warehouse-zones',
  inventoryBatchesEndpointPath: '/batches',
  inventoryWasteRecordsEndpointPath: '/waste-records',
  inventoryReconciliationsEndpointPath: '/inventory-reconciliations',
  inventoryDiscrepanciesEndpointPath: '/inventory-discrepancies',

  // Dispatch
  dispatchOrdersEndpointPath: '/dispatch-orders',
  dispatchCargoEndpointPath: '/cargo-assignments',
  dispatchDestinationsEndpointPath: '/delivery-destinations',
  dispatchVehiclesEndpointPath: '/vehicles',
  dispatchDriversEndpointPath: '/drivers',

  // Traceability
  traceabilityLogsEndpointPath: '/traceability-logs',
  traceabilityCheckpointsEndpointPath: '/route-checkpoints',
  traceabilityDeliveryRecordsEndpointPath: '/delivery-records',

  // Telemetry
  telemetryDevicesEndpointPath: '/devices',
  telemetryModelsEndpointPath: '/device-models',
  telemetryStreamsEndpointPath: '/location-streams',
  telemetryDisconnectionsEndpointPath: '/disconnection-periods',

  // Incident
  incidentRecordsEndpointPath: '/incidents',
  incidentRulesEndpointPath: '/alert-rules',
  incidentActionsEndpointPath: '/corrective-actions',
  incidentNotificationsEndpointPath: '/notifications',

  // Analytics
  analyticsReportsEndpointPath: '/logistics-reports',

  // Subscriptions
  subscriptionPlansEndpointPath: '/subscription-plans',
  subscriptionsEndpointPath: '/subscriptions',
  subscriptionPaymentsEndpointPath: '/payments',
};
