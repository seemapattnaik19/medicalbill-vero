
export default function AIAssistantPanel() {
  async function call(action: string) {
    const res = await fetch('/api/assistant/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action })
    });
    const json = await res.json();
    alert(JSON.stringify(json, null, 2));
  }

  return (
    <aside style={{ border: '1px solid #eee', padding: 16 }}>
      <p>Hi! I'm your bills assistant. I can show overdue bills, suggest payment plans, and remind you of due dates.</p>
      <div style={{ display: 'grid', gap: 8 }}>
        <button onClick={() => call('showOverdue')}>Show overdue bills</button>
        <button onClick={() => call('suggestPlan')}>Suggest payment plan</button>
        <button onClick={() => call('totalDue')}>Total amount due</button>
        <button onClick={() => call('nextDue')}>Next due date</button>
      </div>
      <input placeholder="Ask me about your bills..." style={{ marginTop: 12, width: '100%' }} />
    </aside>
  );
}
