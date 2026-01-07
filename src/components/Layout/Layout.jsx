import Sidebar from "../Sidebar/Sidebar";
import Topbar from "../Topbar/Topbar";
import Dashboard from "../../pages/Dashboard/Dashboard";
import Footer from "../Footer/Footer";
import styles from "./Layout.module.css";

function Layout() {
  return (
    <div className={styles.container}>
      <Topbar />
      <Sidebar />
      <Dashboard />
      <Footer />
    </div>
  );
}

export default Layout;
