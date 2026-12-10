using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Application.Interfaces;
using API.Models;

namespace API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class LabResultController : ControllerBase
    {
        private readonly ILabResultImportService _userImportService;

        public LabResultController(ILabResultImportService labresultImportService)
        {
            _userImportService = labresultImportService;
        }

        [HttpGet("/api/labresults")]
        public async Task<ActionResult<List<LabResultResponse>>> GetSample(CancellationToken cancellationToken)
        {
            using var stream = System.IO.File.OpenRead(Path.Combine(AppContext.BaseDirectory, "Lab_result.txt"));
            var results = await _userImportService.ImportAsync(stream, cancellationToken);
            return Ok(results.Select(result => new LabResultResponse(
                result.Clinic_no,
                result.Barcode,
                result.Patient_id,
                result.Patient_name,
                DateOnly.FromDateTime(result.DOB),
                result.Gender,
                DateOnly.FromDateTime(result.Collectiondate),
                TimeOnly.FromTimeSpan(result.Collectiontime),
                result.Testcode,
                result.Testname,
                result.Result,
                result.Unit,
                result.Refrangelow,
                result.Refrangehigh,
                result.Note,
                result.Nonspecrefs)).ToList());
        }
    }
}