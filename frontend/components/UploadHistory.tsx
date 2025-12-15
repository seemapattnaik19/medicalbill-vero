import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

type Attachment = {
  id: number;
  original_name: string | null;
  stored_name: string | null;
  stored_path: string | null;
  mime_type: string | null;
  size_bytes: number | null;
  uploaded_at: string | null;
};

const formatBytes = (bytes?: number | null) => {
  if (!bytes || bytes <= 0) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(1)} ${units[idx]}`;
};

export default function UploadHistory() {
  const { data, isLoading } = useSWR<Attachment[]>('/api/attachments', fetcher, { refreshInterval: 15000 });

  return (
    <div style={{ border: '1px solid #eee', padding: 16, marginTop: 16 }}>
      <h3>Recent Uploads</h3>
      {isLoading && <p>Loading uploads…</p>}
      {!isLoading && (!data || data.length === 0) && <p>No uploads yet.</p>}
      {!isLoading && data && data.length > 0 && (
        <div style={{ display: 'grid', gap: 8 }}>
          {data.map((item) => (
            <div key={item.id} style={{ borderBottom: '1px solid #f4f4f4', paddingBottom: 8 }}>
              <strong>{item.original_name ?? item.stored_name ?? 'Untitled bill'}</strong>
              <div style={{ fontSize: 12, color: '#555' }}>
                {item.mime_type ?? 'unknown type'} · {formatBytes(item.size_bytes)} ·{' '}
                {item.uploaded_at ? new Date(item.uploaded_at).toLocaleString() : 'pending'}
              </div>
              <div style={{ fontSize: 12, color: '#888' }}>{item.stored_path}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
