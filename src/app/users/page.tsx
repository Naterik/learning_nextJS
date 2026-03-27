// app/page.tsx

// Hàm helper để giả lập delay (nếu cần) và format giờ
const getTime = () => new Date().toLocaleTimeString();

// 1. STATIC DATA (Mặc định hoặc force-cache)
export default async function StaticUsers() {
  // Mặc định fetch trong App Router là 'force-cache'
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'force-cache',
  });
  const data = await res.json();

  return (
    <div className="border p-4 rounded bg-blue-50">
      <h2 className="font-bold text-blue-700">1. Static (Build Time)</h2>
      <p className="text-sm text-gray-600">
        Fetch lúc: <span className="font-mono font-bold text-lg">{getTime()}</span>
      </p>
      <p className="text-lime-700">Số lượng User: {data.length}</p>
      <p className="text-xs mt-2 text-gray-500">Giữ nguyên mãi mãi cho đến khi redeploy.</p>
    </div>
  );
}
