import { useMemo, useState } from "react";
import StartScreen from "./components/StartScreen";
import AuthScreen from "./components/AuthScreen";
import SideBar from "./components/SideBar";
import DashboardView from "./components/DashboardView";
import InventoryView from "./components/InventoryView";
import UploadView from "./components/UploadView";
import ReportsView from "./components/ReportsView";
import AccountView from "./components/AccountView";
import EmptyState from "./components/EmptyState";

const initialInventory = [
  { id: 1, food_name: "Avocado", category: "Produce", quantity: 2, unit: "pcs", carbon_kg: 1.4, status: "fresh" },
  { id: 2, food_name: "Broccoli", category: "Vegetables", quantity: 1.2, unit: "kg", carbon_kg: 0.8, status: "soon" },
  { id: 3, food_name: "Quinoa", category: "Grains", quantity: 0.5, unit: "kg", carbon_kg: 2.1, status: "fresh" },
  { id: 4, food_name: "Almond Milk", category: "Dairy", quantity: 1, unit: "L", carbon_kg: 1.6, status: "fresh" },
];

const initialItemForm = {
  food_name: "",
  category: "",
  quantity: 1,
  unit: "pcs",
  expiry_date: "",
};

const initialAuthForm = { name: "", email: "", password: "", confirmPassword: "" };

const initialHistory = [
  {
    id: 1,
    title: "Welcome to EcoTech",
    description: "Your account is ready and your first inventory is loaded.",
    time: "Just now",
  },
];

function App() {
  const [screen, setScreen] = useState("start");
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState(initialAuthForm);
  const [user, setUser] = useState(null);
  const [inventory, setInventory] = useState(initialInventory);
  const [itemForm, setItemForm] = useState(initialItemForm);
  const [uploadItems, setUploadItems] = useState([]);
  const [extractedText, setExtractedText] = useState("");
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [userHistory, setUserHistory] = useState(initialHistory);

  const activeScreen = screen === "start" ? "dashboard" : screen;

  const pageTitle = {
    dashboard: "Dashboard",
    inventory: "Inventory",
    upload: "Image Upload",
    reports: "Daily Report",
    account: "Profile",
  }[activeScreen];

  const dashboard = useMemo(() => {
    const totalItems = inventory.length;
    const totalCarbon = parseFloat(inventory.reduce((sum, item) => sum + item.carbon_kg, 0).toFixed(1));
    const urgentItems = inventory.filter((item) => item.status === "soon" || item.status === "expired").length;
    const savedTreeEquivalent = Math.max(1, Math.round(totalCarbon / 2));
    const categoryTotals = inventory.reduce((totals, item) => {
      if (!item.category) return totals;
      totals[item.category] = (totals[item.category] || 0) + item.carbon_kg;
      return totals;
    }, {});
    const totalCategoryCarbon = Object.values(categoryTotals).reduce((sum, value) => sum + value, 0);

    const categoryCarbon = Object.entries(categoryTotals)
      .map(([category, carbon]) => ({
        category,
        carbon: parseFloat(carbon.toFixed(1)),
        percent: totalCategoryCarbon ? Math.round((carbon / totalCategoryCarbon) * 100) : 0,
      }))
      .sort((a, b) => b.percent - a.percent);

    return {
      total_items: totalItems,
      total_carbon: totalCarbon,
      urgent_items: urgentItems,
      saved_tree_equivalent: savedTreeEquivalent,
      category_carbon: categoryCarbon,
    };
  }, [inventory]);

  const resetAuth = () => {
    setAuthForm(initialAuthForm);
    setScreen("start");
  };

  const handleLogin = (event) => {
    event.preventDefault();
    const name = authForm.name || "Eco User";
    setUser({ name, email: authForm.email || "hello@ecotech.com", role: "User" });
    setUserHistory([
      {
        id: Date.now(),
        title: "Logged in",
        description: `Welcome back, ${name}. Your pantry data is ready.`,
        time: "Just now",
      },
    ]);
    setScreen("dashboard");
  };

  const handleRegister = (event) => {
    event.preventDefault();
    const name = authForm.name || "Eco User";
    setUser({ name, email: authForm.email || "new@ecotech.com", role: "User" });
    setUserHistory([
      {
        id: Date.now(),
        title: "Account created",
        description: `Thanks for joining EcoTech, ${name}.`,
        time: "Just now",
      },
    ]);
    setScreen("dashboard");
  };

  const handleAddItem = (event) => {
    event.preventDefault();
    if (!itemForm.food_name || !itemForm.category) return;

    const newItem = {
      id: Date.now(),
      food_name: itemForm.food_name,
      category: itemForm.category,
      quantity: itemForm.quantity,
      unit: itemForm.unit,
      carbon_kg: parseFloat((Math.random() * 2 + 0.5).toFixed(1)),
      status: itemForm.expiry_date ? "fresh" : "soon",
    };

    setInventory((current) => [newItem, ...current]);
    setUserHistory((current) => [
      {
        id: Date.now() + 1,
        title: "Item added",
        description: `Added ${newItem.quantity} ${newItem.unit} of ${newItem.food_name} to inventory.`,
        time: "Just now",
      },
      ...current,
    ]);
    setItemForm(initialItemForm);
    setScreen("inventory");
  };

  const handleDelete = (id) => {
    setInventory((current) => current.filter((item) => item.id !== id));
  };

  const handleAnalyze = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setExtractedText(`Detected text from ${file.name}`);
    setUploadItems([
      { id: 201, food_name: "Tomatoes", category: "Produce", carbon_kg: 0.9 },
      { id: 202, food_name: "Lentils", category: "Grains", carbon_kg: 1.6 },
      { id: 203, food_name: "Strawberries", category: "Fruits", carbon_kg: 1.2 },
    ]);
    setUserHistory((current) => [
      {
        id: Date.now() + 2,
        title: "Image analyzed",
        description: `Uploaded ${file.name} and prepared suggested items.`,
        time: "Just now",
      },
      ...current,
    ]);
  };

  const handleConfirmUpload = () => {
    const nextItems = uploadItems.map((item) => ({
      ...item,
      quantity: 1,
      unit: "pcs",
      status: "fresh",
    }));
    setInventory((current) => [...nextItems, ...current]);
    setUserHistory((current) => [
      {
        id: Date.now() + 3,
        title: "Upload confirmed",
        description: `Added ${nextItems.length} scanned item(s) to inventory.`,
        time: "Just now",
      },
      ...current,
    ]);
    setUploadItems([]);
    setExtractedText("");
    setScreen("inventory");
  };

  const handleLogout = () => {
    setUser(null);
    setAuthMode("login");
    setAuthForm(initialAuthForm);
    setUserHistory(initialHistory);
    setScreen("start");
  };

  const handleChangeName = () => {
    const newName = window.prompt("Enter a new display name:", user.name);
    if (!newName || !newName.trim()) return;

    setUser((current) => ({ ...current, name: newName.trim() }));
    setUserHistory((current) => [
      {
        id: Date.now() + 4,
        title: "Name updated",
        description: `Your display name was changed to ${newName.trim()}.`,
        time: "Just now",
      },
      ...current,
    ]);
  };

  if (!user && screen === "start") {
    return <StartScreen onStart={() => setScreen("login")} />;
  }

  if (!user) {
    return (
      <AuthScreen
        mode={authMode}
        form={authForm}
        onBack={() => setScreen("start")}
        onModeChange={(mode) => { setAuthMode(mode); setScreen(mode); }}
        onFormChange={setAuthForm}
        onSubmit={authMode === "login" ? handleLogin : handleRegister}
      />
    );
  }

  return (
    <div className={`dashboard-shell ${sidebarExpanded ? "expanded" : ""}`}>
      <SideBar
        active={activeScreen}
        onNavigate={setScreen}
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((current) => !current)}
        onLogout={handleLogout}
        user={user}
      />
      <main className="dashboard-content">
        <div className="panel-title top-bar">
          <div >
            <p className="top-label">Welcome back</p>
            <h1 className="top-h">{pageTitle}</h1>
          </div>
          <div className="top-actions">
            <span>{user.name}</span>
            
          </div>
        </div>

        {activeScreen === "dashboard" && <DashboardView dashboard={dashboard} />}
        {activeScreen === "inventory" && (
          <InventoryView
            inventory={inventory}
            itemForm={itemForm}
            onFormChange={setItemForm}
            onAdd={handleAddItem}
            onDelete={handleDelete}
          />
        )}
        {activeScreen === "upload" && (
          <UploadView
            loading={false}
            uploadItems={uploadItems}
            extractedText={extractedText}
            onAnalyze={handleAnalyze}
            onConfirm={handleConfirmUpload}
          />
        )}
        {activeScreen === "reports" && (
          <ReportsView dashboard={dashboard} inventory={inventory} />
        )}
        {activeScreen === "account" && (
          <AccountView
            user={user}
            history={userHistory}
            onUpdateName={handleChangeName}
            onLogout={handleLogout}
          />
        )}
        {!["dashboard", "inventory", "upload", "reports", "account"].includes(activeScreen) && (
          <EmptyState text="Select a section from the sidebar to view your EcoTech dashboard." />
        )}
      </main>
    </div>
  );
}

export default App;
