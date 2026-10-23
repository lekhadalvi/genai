import { useState, useEffect } from "react";
import AdminLogin from "../components/AdminLogin";
import AdminDashboard from "../components/AdminDashboard";
import { adminLoginApi, adminLogoutApi, adminGetMeApi } from "../services/admin.api";
import { useToast } from "../../../src/components/toast/ToastContext";

const AdminPage = () => {
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const verifyAdmin = async () => {
      const adminToken = localStorage.getItem("admin_token");
      if (!adminToken) {
        setAdminUser(null);
        setCheckingAuth(false);
        return;
      }

      try {
        const res = await adminGetMeApi();
        if (res?.admin) {
          setAdminUser(res.admin);
        }
      } catch (err) {
        localStorage.removeItem("admin_token");
        setAdminUser(null);
      } finally {
        setCheckingAuth(false);
      }
    };

    verifyAdmin();
  }, []);

  const handleLogin = async (username, password) => {
    const res = await adminLoginApi({ username, password });
    if (res?.token) {
      localStorage.setItem("admin_token", res.token);
    }
    if (res?.admin) {
      setAdminUser(res.admin);
    } else {
      setAdminUser({ username, role: "admin" });
    }
    toast.success("Welcome to Admin Command Center");
  };

  const handleLogout = async () => {
    try {
      await adminLogoutApi();
    } catch (e) {
      // silenced
    } finally {
      localStorage.removeItem("admin_token");
      setAdminUser(null);
      toast.success("Admin session terminated");
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center text-slate-400 font-sans text-xs">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  if (!adminUser) {
    return <AdminLogin onLoginSuccess={handleLogin} />;
  }

  return <AdminDashboard adminUser={adminUser} onLogout={handleLogout} />;
};

export default AdminPage;
