
import useSWR from 'swr';
const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function BillSummary() {
  const { data } = useSWR('/api/summary', fetcher);
  return (
    <div style={{ border: '1px solid #eee', padding: 16, marginTop: 16 }}>
      <h3>Bill Summary</h3>
      <div>Total Pending: ${((data?.totalPendingCents ?? 0) / 100).toFixed(2)}</div>
      <div>Upcoming Bills: {data?.upcomingCount ?? 0}</div>
    </div>
  );
}
