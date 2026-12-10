using Domain;

namespace Application.Interfaces
{
    public interface ILabResultImportService
    {
        Task<List<LabResult>> ImportAsync(Stream stream, CancellationToken cancellationToken = default);
    }
}

