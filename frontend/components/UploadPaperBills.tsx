
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useSWRConfig } from 'swr';

const MAX_SIZE = 10 * 1024 * 1024;
const ACCEPT = { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] };

export default function UploadPaperBills() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { mutate } = useSWRConfig();

  const onDrop = useCallback((accepted: File[]) => {
    const valid = accepted.filter(f => f.size <= MAX_SIZE);
    setFiles(prev => [...prev, ...valid]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: ACCEPT, maxSize: MAX_SIZE });

  async function uploadAll() {
    if (files.length === 0 || isUploading) return;
    setIsUploading(true);
    setError(null);
    try {
      for (const f of files) {
        const form = new FormData();
        form.append('file', f);
        const res = await fetch('/api/upload', { method: 'POST', body: form });
        if (!res.ok) {
          const message = await res.text();
          throw new Error(message || 'Upload failed');
        }
      }
      setFiles([]);
      await mutate('/api/attachments');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error while uploading');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div {...getRootProps({ className: 'upload-card', style: { border: '1px dashed #ccc', padding: 24 } })}>
      <input {...getInputProps()} />
      <p>{isDragActive ? 'Drop your bills...' : 'Drag and drop bills here or Browse Files'}</p>
      <small>Supports PDF, JPG, PNG (max 10MB per file)</small>
      <div style={{ marginTop: 12 }}>
        <button onClick={uploadAll} disabled={files.length === 0 || isUploading}>
          {isUploading ? 'Processing…' : `Process${files.length ? ` (${files.length})` : ''}`}
        </button>
      </div>
      {files.length > 0 && (
        <ul style={{ marginTop: 12, fontSize: 12 }}>
          {files.map((file) => (
            <li key={file.name + file.size}>{file.name} – {(file.size / 1024 / 1024).toFixed(2)} MB</li>
          ))}
        </ul>
      )}
      {error && <p style={{ color: 'crimson', marginTop: 8 }}>{error}</p>}
    </div>
  );
}
