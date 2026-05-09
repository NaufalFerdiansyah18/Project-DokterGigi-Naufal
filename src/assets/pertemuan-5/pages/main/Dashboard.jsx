import { FaUserFriends, FaCalendarCheck, FaUserMd, FaTooth, FaClock } from "react-icons/fa";
import { useClinic } from "../../context/ClinicContext";
import PageHeader from "../../components/PageHeader";

export default function Dashboard() {
  const { patients, doctors } = useClinic();

  // Statistics
  const totalPatients = patients.length;
  const appointmentsToday = patients.length; // MOCK
  const activeDoctors = doctors.filter(d => d.status === "Active").length;

  // Popular Treatments Logic
  const treatmentCounts = patients.reduce((acc, p) => {
    if (p.treatment) {
      acc[p.treatment] = (acc[p.treatment] || 0) + 1;
    }
    return acc;
  }, {});
  
  const popularTreatments = Object.entries(treatmentCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  return (
    <div className="flex flex-col w-full pb-10">
      <PageHeader title="Overview" breadcrumb={["Dashboard"]} />

      {/* 1. Statistik Utama (Top Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 mt-4">
        {/* Total Patients */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-full bg-[#E8F8F6] text-[#1A7C6E] flex items-center justify-center text-2xl shrink-0">
            <FaUserFriends />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Total Patients</p>
            <h3 className="text-2xl font-bold text-gray-800">{totalPatients}</h3>
          </div>
        </div>

        {/* Appointments Today */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl shrink-0">
            <FaCalendarCheck />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Appointments</p>
            <h3 className="text-2xl font-bold text-gray-800">{appointmentsToday}</h3>
          </div>
        </div>

        {/* Active Doctors */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-2xl shrink-0">
            <FaUserMd />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Active Doctors</p>
            <h3 className="text-2xl font-bold text-gray-800">{activeDoctors}</h3>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri & Tengah */}
        <div className="lg:col-span-2 space-y-8">
          

          {/* 2. Appointment Hari Ini */}
          <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Appointments Today</h2>
              <button className="text-sm font-semibold text-[#1A7C6E] hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50/50 text-gray-500 font-semibold border-b border-gray-50">
                  <tr>
                    <th className="px-6 py-4">Jam</th>
                    <th className="px-6 py-4">Pasien</th>
                    <th className="px-6 py-4">Dokter</th>
                    <th className="px-6 py-4">Treatment</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {patients.slice(0, 5).map((p, idx) => (
                    <tr key={p.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-6 py-4 text-gray-500 font-medium">
                        09:{idx}0
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#E8F8F6] text-[#1A7C6E] flex items-center justify-center font-bold text-xs">
                            {p.nama.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-gray-800">{p.nama}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{p.dokter || "-"}</td>
                      <td className="px-6 py-4 text-gray-600">{p.treatment || "-"}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          p.status === 'Active' ? 'bg-green-100 text-green-700' : 
                          p.status === 'Completed' ? 'bg-blue-100 text-blue-700' :
                          p.status === 'Waiting' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Kolom Kanan */}
        <div className="space-y-8">
          
          {/* 3. Dokter Aktif Hari Ini */}
          <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5">Active Doctors</h2>
            <div className="space-y-4">
              {doctors.filter(d => d.status === 'Active').map(d => (
                <div key={d.id} className="flex items-center gap-4 p-3 rounded-xl border border-gray-50 hover:bg-gray-50 transition">
                  <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xl shrink-0">
                    {d.nama.replace("drg. ", "").charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 truncate">{d.nama}</h4>
                    <p className="text-xs text-[#1A7C6E] font-medium">{d.spesialis}</p>
                  </div>
                  <div className="text-xs text-gray-400 flex items-center gap-1">
                    <FaClock /> 08:00
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Treatment Populer */}
          <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-5">Popular Treatments</h2>
            <div className="space-y-4">
              {popularTreatments.length > 0 ? popularTreatments.map((t, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                      <FaTooth className="text-sm" />
                    </div>
                    <span className="font-semibold text-gray-700">{t.name}</span>
                  </div>
                  <span className="font-bold text-gray-800">{t.count}</span>
                </div>
              )) : (
                <p className="text-sm text-gray-400 italic">Belum ada data treatment.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}