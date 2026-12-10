import { useOutletContext } from 'react-router';
import type { LabResult } from './lib/types/result';
import { LabResultTable } from './Components/LabResultTable';
import { LabResultTableCarousel } from './Components/LabResultTableCarousel';

type Ctx = { results: LabResult[]; query: string };

export function TablePage() {
  const { results } = useOutletContext<Ctx>();
  return <LabResultTable results={results} />;
}

export function CarouselPage() {
  const { results, query } = useOutletContext<Ctx>();
  return <LabResultTableCarousel results={results} key={query} />;
}
