export interface LabResult {
  clinicNo: string;
  patientId: string;
  barcode: string;
  testCode: string;
  testName: string;
  result: string;
  collectionDate: string;
  collectionTime: string;
  patientName: string;
  dob: string;
  gender: string;
  unit: string;
  refRangeLow: string;
  refRangeHigh: string;
  note: string;
  nonSpecRefs: string;
}