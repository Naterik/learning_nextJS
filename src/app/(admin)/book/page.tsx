// app/page.tsx

// Hàm helper để giả lập delay (nếu cần) và format giờ
const getTime = () => new Date().toLocaleTimeString();

// 1. STATIC DATA (Mặc định hoặc force-cache)
async function StaticUsers() {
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
      <p>Số lượng User: {data.length}</p>
      <p className="text-xs mt-2 text-gray-500">Giữ nguyên mãi mãi cho đến khi redeploy.</p>
    </div>
  );
}

// 2. DYNAMIC DATA (No Store)
async function DynamicPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', {
    cache: 'no-store', // KHÔNG BAO GIỜ CACHE
  });
  const data = await res.json();

  return (
    <div className="border p-4 rounded bg-green-50">
      <h2 className="font-bold text-green-700">2. Dynamic (Real-time)</h2>
      <p className="text-sm text-gray-600">
        Fetch lúc: <span className="font-mono font-bold text-lg">{getTime()}</span>
      </p>
      <p>Số lượng Post: {data.length}</p>
      <p className="text-xs mt-2 text-gray-500">Thay đổi liên tục mỗi khi F5.</p>
    </div>
  );
}

// 3. REVALIDATED DATA (ISR - Time based)
async function RevalidatedTodos() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
    next: { revalidate: 10 }, // Cache trong 10 giây
  });
  const data = await res.json();

  return (
    <div className="border p-4 rounded bg-orange-50">
      <h2 className="font-bold text-orange-700">3. ISR (10s Update)</h2>
      <p className="text-sm text-gray-600">
        Fetch lúc: <span className="font-mono font-bold text-lg">{getTime()}</span>
      </p>
      <p>Số lượng Todo: {data.length}</p>
      <p className="text-xs mt-2 text-gray-500">
        Giữ nguyên trong 10s. Sau 10s nếu F5 sẽ cập nhật mới.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <main className="p-10 space-y-4">
      <h1 className="text-2xl font-bold mb-6">Demo Next.js Caching Strategies</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StaticUsers />
        {/* <DynamicPosts /> */}
        <RevalidatedTodos />
      </div>
    </main>
  );
}
