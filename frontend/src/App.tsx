import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Placeholder components for each module
const PatientRegistration = () => <div>Patient Registration Module</div>;
const PatientRecordsSearch = () => <div>Patient Records & Search Module</div>;
const PaymentsBilling = () => <div>Payments and Billing Module</div>;
const AppointmentQueueManagement = () => <div>Appointment & Queue Management Module</div>;
const PatientNotificationsCommunication = () => <div>Patient Notifications & Communication Module</div>;
const ClinicalOrdersResults = () => <div>Clinical Orders & Results Module</div>;
const DoctorsDeskRoleAccess = () => <div>Doctor's Desk & Role-based Access Module</div>;
const PatientPortal = () => <div>Patient Portal Module</div>;
const CriticalCareOrderManagement = () => <div>Critical Care and Order Management Module</div>;
const MedicationManagement = () => <div>Medication Management Module</div>;
const UserAuthenticationAppointmentScheduling = () => <div>User Authentication and Appointment Scheduling Module</div>;
const PatientInformationClinicalData = () => <div>Patient Information and Clinical Data Module</div>;
const PointOfCareMobileSupport = () => <div>Point of Care and Mobile Support Module</div>;
const PatientTrackingBedManagement = () => <div>Patient Tracking and Bed Management Module</div>;
const OperationTheatreManagement = () => <div>Operation Theatre (OT) Management Module</div>;
const OperatingTheatreInformationDisplay = () => <div>Operating Theatre Information Display Module</div>;
const InpatientMealManagement = () => <div>Inpatient Meal Management Module</div>;
const InventoryStockManagement = () => <div>Inventory and Stock Management Module</div>;
const StockClassificationTracking = () => <div>Stock Classification and Tracking Module</div>;
const InventoryStockControl = () => <div>Inventory Management and Stock Control Module</div>;
const SupplyChainDemandManagement = () => <div>Supply Chain and Demand Management Module</div>;
const SystemIntegrationComplianceMaintenance = () => <div>System Integration, Compliance, and Maintenance Module</div>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/patient-registration" element={<PatientRegistration />} />
        <Route path="/patient-records-search" element={<PatientRecordsSearch />} />
        <Route path="/payments-billing" element={<PaymentsBilling />} />
        <Route path="/appointment-queue-management" element={<AppointmentQueueManagement />} />
        <Route path="/patient-notifications-communication" element={<PatientNotificationsCommunication />} />
        <Route path="/clinical-orders-results" element={<ClinicalOrdersResults />} />
        <Route path="/doctors-desk-role-access" element={<DoctorsDeskRoleAccess />} />
        <Route path="/patient-portal" element={<PatientPortal />} />
        <Route path="/critical-care-order-management" element={<CriticalCareOrderManagement />} />
        <Route path="/medication-management" element={<MedicationManagement />} />
        <Route path="/user-auth-appointment-scheduling" element={<UserAuthenticationAppointmentScheduling />} />
        <Route path="/patient-information-clinical-data" element={<PatientInformationClinicalData />} />
        <Route path="/point-of-care-mobile-support" element={<PointOfCareMobileSupport />} />
        <Route path="/patient-tracking-bed-management" element={<PatientTrackingBedManagement />} />
        <Route path="/operation-theatre-management" element={<OperationTheatreManagement />} />
        <Route path="/operating-theatre-information-display" element={<OperatingTheatreInformationDisplay />} />
        <Route path="/inpatient-meal-management" element={<InpatientMealManagement />} />
        <Route path="/inventory-stock-management" element={<InventoryStockManagement />} />
        <Route path="/stock-classification-tracking" element={<StockClassificationTracking />} />
        <Route path="/inventory-stock-control" element={<InventoryStockControl />} />
        <Route path="/supply-chain-demand-management" element={<SupplyChainDemandManagement />} />
        <Route path="/system-integration-compliance-maintenance" element={<SystemIntegrationComplianceMaintenance />} />

        <Route path="/" element={<Navigate to="/patient-registration" replace />} />
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
