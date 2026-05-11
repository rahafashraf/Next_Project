import { auth } from '../lib/auth'
import { redirect } from 'next/navigation'

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user) redirect('/login')

  const mockOrders = [
    { id: '#1234', date: 'Oct 12, 2023', status: 'Delivered', total: 120.50 },
    { id: '#1235', date: 'Nov 05, 2023', status: 'Processing', total: 45.00 },
  ]

  return (
    <main className="p-8 bg-[#faf7f2] min-h-screen">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-2xl font-bold text-[#4a3728]">Account Settings</h1>

        <div className="bg-white border border-[#ede0d4] rounded-3xl p-8 shadow-sm">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-[#f5f0eb] flex items-center justify-center text-2xl font-bold text-[#4a3728]">
              {session.user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-bold text-[#4a3728]">{session.user.name}</p>
              <p className="text-sm text-[#a68f7d]">{session.user.email}</p>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="p-4 rounded-2xl bg-[#faf7f2]/50 border border-[#ede0d4]">
              <label className="text-[10px] uppercase font-bold text-[#a68f7d]">Full Name</label>
              <p className="text-sm font-medium text-[#4a3728]">{session.user.name}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#ede0d4] rounded-3xl p-8 shadow-sm">
          <h2 className="text-lg font-bold text-[#4a3728] mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-5 rounded-2xl bg-[#fdfbf9] border border-[#faf7f2]">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#4a3728]">{order.id}</p>
                  <p className="text-xs text-[#a68f7d]">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#bc6c25]">${order.total}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede0d4] text-[#4a3728] font-bold">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}