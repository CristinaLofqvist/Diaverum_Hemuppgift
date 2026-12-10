import type { LabResult } from './types/result';

export const columns: { key: keyof LabResult; label: string }[] = [
  { key: 'clinicNo', label: 'Clinic No' },
  { key: 'barcode', label: 'Barcode' },
  { key: 'patientId', label: 'Patient ID' },
  { key: 'patientName', label: 'Patient Name' },
  { key: 'dob', label: 'DOB' },
  { key: 'gender', label: 'Gender' },
  { key: 'collectionDate', label: 'Collection Date' },
  { key: 'collectionTime', label: 'Collection Time' },
  { key: 'testCode', label: 'Test Code' },
  { key: 'testName', label: 'Test Name' },
  { key: 'result', label: 'Result' },
  { key: 'unit', label: 'Unit' },
  { key: 'refRangeLow', label: 'Ref Range Low' },
  { key: 'refRangeHigh', label: 'Ref Range High' },
  { key: 'note', label: 'Note' },
  { key: 'nonSpecRefs', label: 'Non Spec Refs' },
];
