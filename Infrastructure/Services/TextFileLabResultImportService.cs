using System.Globalization;
using Application.Interfaces;
using CsvHelper;
using CsvHelper.Configuration;
using Domain;

public class CsvLabResultImportService : ILabResultImportService
{
    public async Task<List<LabResult>> ImportAsync(Stream stream, CancellationToken cancellationToken = default)
    {
        using var reader = new StreamReader(stream, leaveOpen: true);
        using var csv = new CsvReader(reader, new CsvConfiguration(CultureInfo.InvariantCulture)
        {
            Delimiter = "|",
            PrepareHeaderForMatch = args => args.Header.ToLowerInvariant()
        });

        var results = new List<LabResult>();
        await foreach (var result in csv.GetRecordsAsync<LabResult>(cancellationToken))
        {
            results.Add(result);
        }

        return results;
    }
}