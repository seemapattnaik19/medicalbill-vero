
import UploadPaperBills from '../components/UploadPaperBills';
import UploadHistory from '../components/UploadHistory';
import BillSummary from '../components/BillSummary';
import BillsList from '../components/BillsList';
import AIAssistantPanel from '../components/AIAssistantPanel';

export default function Home() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: 24 }}>
      <div>
        <UploadPaperBills />
        <UploadHistory />
        <BillSummary />
        <BillsList />
      </div>
      <AIAssistantPanel />
    </div>
  );
}
