import AdminNav from "./AdminNav";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <AdminNav />

      <main className="p-6">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;