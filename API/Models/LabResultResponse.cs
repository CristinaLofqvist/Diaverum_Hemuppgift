namespace API.Models;

public sealed record LabResultResponse(
    string ClinicNo,
    string Barcode,
    string PatientId,
    string PatientName,
    DateOnly Dob,
    string Gender,
    DateOnly CollectionDate,
    TimeOnly CollectionTime,
    string TestCode,
    string TestName,
    string Result,
    string Unit,
    string RefRangeLow,
    string RefRangeHigh,
    string Note,
    string NonSpecRefs);

