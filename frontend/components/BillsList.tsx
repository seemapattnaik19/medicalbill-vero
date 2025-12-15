
import useSWR from 'swr';
const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function BillsList() {
  const { data, mutate } = useSWR('/api/bills', fetcher);

  async function schedule(id: number) {
    await fetch(`/api/bills/${id}/schedule`, { method: 'POST' });
    mutate();
  }

  async function pay(id: number) {
    await fetch(`/api/bills/${id}/pay`, { method: 'POST' });
    mutate();
  }

  return (
    <div style={{ border: '1px solid #eee', padding: 16, marginTop: 16 }}>
      <h3>All Bills</h3>
      {(data ?? []).map((b: any) => (
        <div key={b.id} style={{ display: 'grid', gridTemplateColumns: '1fr 100px 200px', gap: 12, padding: 8, borderBottom: '1px solid #f0f0f0' }}>
          <div>
            <strong>{b.providerName}</strong> <span style={{ padding: '2px 6px', border: '1px solid #ddd', borderRadius: 8 }}>{b.status}</span>
            <div>{b.description}</div>
            <div>Due: {new Date(b.due_date).toLocaleDateString()}</div>
          </div>
          <div>${(b.amount_cents / 100).toFixed(2)}</div>
          <div>
            <button onClick={() => schedule(b.id)} style={{ marginRight: 8 }}>Schedule</button>
            <button onClick={() => pay(b.id)}>Pay Now</button>
          </div>
        </div>
      ))}
    </div>
  );
}
