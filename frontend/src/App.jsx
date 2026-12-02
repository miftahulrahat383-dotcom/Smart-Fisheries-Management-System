
import { useEffect, useState } from 'react';
import './App.css';

const API = 'http://localhost:5000/api';

function App() {
  // ===============================
  // POND STATES
  // ===============================

  const [ponds, setPonds] = useState([]);
  const [pondName, setPondName] = useState('');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [fishType, setFishType] = useState('');
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  // ===============================
  // FISH STOCK STATES
  // ===============================

  const [fishStocks, setFishStocks] = useState([]);
  const [stockForm, setStockForm] = useState({
    pond_id: '',
    fish_name: '',
    quantity: '',
    average_weight: '',
    stocking_date: '',
  });
  const [stockEditId, setStockEditId] = useState(null);
  const [stockMessage, setStockMessage] = useState('');

  // ===============================
  // FEEDING RECORDS STATES
  // ===============================

  const [feedingRecords, setFeedingRecords] = useState([]);
  const [feedingForm, setFeedingForm] = useState({
    pond_id: '',
    feed_name: '',
    quantity: '',
    feeding_date: '',
  });
  const [feedingEditId, setFeedingEditId] = useState(null);
  const [feedingMessage, setFeedingMessage] = useState('');

  // ===============================
  // WATER QUALITY STATES
  // ===============================

  const [waterRecords, setWaterRecords] = useState([]);
  const [waterForm, setWaterForm] = useState({
    pond_id: '',
    ph: '',
    temperature: '',
    dissolved_oxygen: '',
    ammonia: '',
    measurement_date: '',
  });
  const [waterEditId, setWaterEditId] = useState(null);
  const [waterMessage, setWaterMessage] = useState('');

  // ===============================
  // EXPENSES STATES
  // ===============================

  const [expenses, setExpenses] = useState([]);
  const [expenseForm, setExpenseForm] = useState({
    pond_id: '',
    expense_type: '',
    amount: '',
    expense_date: '',
    description: '',
  });
  const [expenseEditId, setExpenseEditId] = useState(null);
  const [expenseMessage, setExpenseMessage] = useState('');

  // ===============================
  // SALES STATES
  // ===============================

  const [sales, setSales] = useState([]);
  const [saleForm, setSaleForm] = useState({
    pond_id: '',
    fish_name: '',
    quantity: '',
    price_per_kg: '',
    sale_date: '',
  });
  const [saleEditId, setSaleEditId] = useState(null);
  const [saleMessage, setSaleMessage] = useState('');
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  // ===============================
  // FETCH DATA
  // ===============================

  const fetchPonds = async () => {
    try {
      const response = await fetch(`${API}/ponds`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setPonds(data);
    } catch (error) {
      console.log('Error fetching ponds:', error);
    }
  };

  const fetchFishStocks = async () => {
    try {
      const response = await fetch(`${API}/fish-stocks`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setFishStocks(data);
    } catch (error) {
      console.log('Error fetching fish stocks:', error);
    }
  };

  const fetchFeedingRecords = async () => {
    try {
      const response = await fetch(`${API}/feeding-records`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setFeedingRecords(data);
    } catch (error) {
      console.log('Error fetching feeding records:', error);
    }
  };

  const fetchWaterRecords = async () => {
    try {
      const response = await fetch(`${API}/water-quality`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setWaterRecords(data);
    } catch (error) {
      console.log('Error fetching water quality:', error);
    }
  };

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API}/expenses`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setExpenses(data);
    } catch (error) {
      console.log('Error fetching expenses:', error);
    }
  };

  const fetchSales = async () => {
    try {
      const response = await fetch(`${API}/sales`);
      const data = await response.json();
      if (response.ok && Array.isArray(data)) setSales(data);
    } catch (error) {
      console.log('Error fetching sales:', error);
    }
  };

  const fetchMonthlyRevenue = async () => {
    try {
      const response = await fetch(`${API}/sales/monthly-revenue`);
      const data = await response.json();

      if (response.ok) {
        setMonthlyRevenue(Number(data.monthly_revenue) || 0);
      }
    } catch (error) {
      console.log('Error fetching monthly revenue:', error);
    }
  };

  const fetchTotalRevenue = async () => {
    try {
      const response = await fetch(`${API}/sales/total`);
      const data = await response.json();

      if (response.ok) {
        setTotalRevenue(Number(data.total_revenue) || 0);
      }
    } catch (error) {
      console.log('Error fetching total revenue:', error);
    }
  };

  const refreshSalesData = () => {
    fetchSales();
    fetchMonthlyRevenue();
    fetchTotalRevenue();
  };

  useEffect(() => {
    fetchPonds();
    fetchFishStocks();
    fetchFeedingRecords();
    fetchWaterRecords();
    fetchExpenses();
    refreshSalesData();
  }, []);

  // ===============================
  // POND MANAGEMENT
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const pondData = {
      pond_name: pondName,
      location,
      area: Number(area),
      fish_type: fishType,
    };

    try {
      const response = await fetch(
        editId ? `${API}/ponds/${editId}` : `${API}/ponds`,
        {
          method: editId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(pondData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(editId ? 'Pond updated successfully!' : 'Pond added successfully!');
        setPondName('');
        setLocation('');
        setArea('');
        setFishType('');
        setEditId(null);
        fetchPonds();
      } else {
        setMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setMessage('Backend connection failed!');
    }
  };

  const handleEdit = (pond) => {
    setEditId(pond.id);
    setPondName(pond.pond_name);
    setLocation(pond.location);
    setArea(pond.area);
    setFishType(pond.fish_type);
    setMessage('Editing Pond ID: ' + pond.id);

    document.getElementById('pond-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setPondName('');
    setLocation('');
    setArea('');
    setFishType('');
    setMessage('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this pond?')) return;

    try {
      const response = await fetch(`${API}/ponds/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Pond deleted successfully!');
        fetchPonds();
        fetchFishStocks();
        fetchFeedingRecords();
        fetchWaterRecords();
        fetchExpenses();
        refreshSalesData();
      } else {
        setMessage(data.message || data.error || 'Failed to delete pond.');
      }
    } catch (error) {
      console.log(error);
      setMessage('Backend connection failed!');
    }
  };

  // ===============================
  // FISH STOCK MANAGEMENT
  // ===============================

  const handleStockChange = (e) => {
    setStockForm({
      ...stockForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleStockSubmit = async (e) => {
    e.preventDefault();
    setStockMessage('');

    const stockData = {
      ...stockForm,
      pond_id: Number(stockForm.pond_id),
      quantity: Number(stockForm.quantity),
      average_weight: Number(stockForm.average_weight),
    };

    try {
      const response = await fetch(
        stockEditId
          ? `${API}/fish-stocks/${stockEditId}`
          : `${API}/fish-stocks`,
        {
          method: stockEditId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(stockData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setStockMessage(
          stockEditId
            ? 'Fish stock updated successfully!'
            : 'Fish stock added successfully!'
        );

        setStockForm({
          pond_id: '',
          fish_name: '',
          quantity: '',
          average_weight: '',
          stocking_date: '',
        });

        setStockEditId(null);
        fetchFishStocks();
      } else {
        setStockMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setStockMessage('Backend connection failed!');
    }
  };

  const handleStockEdit = (stock) => {
    setStockEditId(stock.id);

    setStockForm({
      pond_id: String(stock.pond_id),
      fish_name: stock.fish_name,
      quantity: stock.quantity,
      average_weight: stock.average_weight,
      stocking_date: stock.stocking_date
        ? String(stock.stocking_date).slice(0, 10)
        : '',
    });

    setStockMessage('Editing Fish Stock ID: ' + stock.id);

    document.getElementById('fish-stock-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelStockEdit = () => {
    setStockEditId(null);
    setStockForm({
      pond_id: '',
      fish_name: '',
      quantity: '',
      average_weight: '',
      stocking_date: '',
    });
    setStockMessage('');
  };

  const handleStockDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this fish stock?')) return;

    try {
      const response = await fetch(`${API}/fish-stocks/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setStockMessage('Fish stock deleted successfully!');
        fetchFishStocks();
      } else {
        setStockMessage(data.message || data.error || 'Failed to delete fish stock.');
      }
    } catch (error) {
      console.log(error);
      setStockMessage('Backend connection failed!');
    }
  };

  // ===============================
  // FEEDING RECORDS MANAGEMENT
  // ===============================

  const handleFeedingChange = (e) => {
    setFeedingForm({
      ...feedingForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleFeedingSubmit = async (e) => {
    e.preventDefault();
    setFeedingMessage('');

    const feedingData = {
      ...feedingForm,
      pond_id: Number(feedingForm.pond_id),
      quantity: Number(feedingForm.quantity),
    };

    try {
      const response = await fetch(
        feedingEditId
          ? `${API}/feeding-records/${feedingEditId}`
          : `${API}/feeding-records`,
        {
          method: feedingEditId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(feedingData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setFeedingMessage(
          feedingEditId
            ? 'Feeding record updated successfully!'
            : 'Feeding record added successfully!'
        );

        setFeedingForm({
          pond_id: '',
          feed_name: '',
          quantity: '',
          feeding_date: '',
        });

        setFeedingEditId(null);
        fetchFeedingRecords();
      } else {
        setFeedingMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setFeedingMessage('Backend connection failed!');
    }
  };

  const handleFeedingEdit = (record) => {
    setFeedingEditId(record.id);

    setFeedingForm({
      pond_id: String(record.pond_id),
      feed_name: record.feed_name,
      quantity: record.quantity,
      feeding_date: record.feeding_date
        ? String(record.feeding_date).slice(0, 10)
        : '',
    });

    setFeedingMessage('Editing Feeding Record ID: ' + record.id);

    document.getElementById('feeding-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelFeedingEdit = () => {
    setFeedingEditId(null);
    setFeedingForm({
      pond_id: '',
      feed_name: '',
      quantity: '',
      feeding_date: '',
    });
    setFeedingMessage('');
  };

  const handleFeedingDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feeding record?')) return;

    try {
      const response = await fetch(`${API}/feeding-records/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setFeedingMessage('Feeding record deleted successfully!');
        fetchFeedingRecords();
      } else {
        setFeedingMessage(data.message || data.error || 'Failed to delete record.');
      }
    } catch (error) {
      console.log(error);
      setFeedingMessage('Backend connection failed!');
    }
  };

  // ===============================
  // WATER QUALITY MANAGEMENT
  // ===============================

  const handleWaterChange = (e) => {
    setWaterForm({
      ...waterForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleWaterSubmit = async (e) => {
    e.preventDefault();
    setWaterMessage('');

    const waterData = {
      ...waterForm,
      pond_id: Number(waterForm.pond_id),
      ph: Number(waterForm.ph),
      temperature: Number(waterForm.temperature),
      dissolved_oxygen: Number(waterForm.dissolved_oxygen),
      ammonia: Number(waterForm.ammonia),
    };

    try {
      const response = await fetch(
        waterEditId
          ? `${API}/water-quality/${waterEditId}`
          : `${API}/water-quality`,
        {
          method: waterEditId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(waterData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setWaterMessage(
          waterEditId
            ? 'Water quality updated successfully!'
            : 'Water quality record added successfully!'
        );

        setWaterForm({
          pond_id: '',
          ph: '',
          temperature: '',
          dissolved_oxygen: '',
          ammonia: '',
          measurement_date: '',
        });

        setWaterEditId(null);
        fetchWaterRecords();
      } else {
        setWaterMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setWaterMessage('Backend connection failed!');
    }
  };

  const handleWaterEdit = (record) => {
    setWaterEditId(record.id);

    setWaterForm({
      pond_id: String(record.pond_id),
      ph: record.ph ?? '',
      temperature: record.temperature ?? '',
      dissolved_oxygen: record.dissolved_oxygen ?? '',
      ammonia: record.ammonia ?? '',
      measurement_date: record.measurement_date
        ? String(record.measurement_date).slice(0, 10)
        : '',
    });

    setWaterMessage('Editing Water Quality ID: ' + record.id);

    document.getElementById('water-quality-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelWaterEdit = () => {
    setWaterEditId(null);
    setWaterForm({
      pond_id: '',
      ph: '',
      temperature: '',
      dissolved_oxygen: '',
      ammonia: '',
      measurement_date: '',
    });
    setWaterMessage('');
  };

  const handleWaterDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this water quality record?')) return;

    try {
      const response = await fetch(`${API}/water-quality/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setWaterMessage('Water quality record deleted successfully!');
        fetchWaterRecords();
      } else {
        setWaterMessage(data.message || data.error || 'Failed to delete record.');
      }
    } catch (error) {
      console.log(error);
      setWaterMessage('Backend connection failed!');
    }
  };

  // ===============================
  // EXPENSES MANAGEMENT
  // ===============================

  const handleExpenseChange = (e) => {
    setExpenseForm({
      ...expenseForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    setExpenseMessage('');

    const expenseData = {
      ...expenseForm,
      pond_id: expenseForm.pond_id
        ? Number(expenseForm.pond_id)
        : null,
      amount: Number(expenseForm.amount),
    };

    try {
      const response = await fetch(
        expenseEditId
          ? `${API}/expenses/${expenseEditId}`
          : `${API}/expenses`,
        {
          method: expenseEditId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(expenseData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setExpenseMessage(
          expenseEditId
            ? 'Expense updated successfully!'
            : 'Expense added successfully!'
        );

        setExpenseForm({
          pond_id: '',
          expense_type: '',
          amount: '',
          expense_date: '',
          description: '',
        });

        setExpenseEditId(null);
        fetchExpenses();
      } else {
        setExpenseMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setExpenseMessage('Backend connection failed!');
    }
  };

  const handleExpenseEdit = (expense) => {
    setExpenseEditId(expense.id);

    setExpenseForm({
      pond_id: expense.pond_id ? String(expense.pond_id) : '',
      expense_type: expense.expense_type,
      amount: expense.amount,
      expense_date: expense.expense_date
        ? String(expense.expense_date).slice(0, 10)
        : '',
      description: expense.description || '',
    });

    setExpenseMessage('Editing Expense ID: ' + expense.id);

    document.getElementById('expense-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelExpenseEdit = () => {
    setExpenseEditId(null);

    setExpenseForm({
      pond_id: '',
      expense_type: '',
      amount: '',
      expense_date: '',
      description: '',
    });

    setExpenseMessage('');
  };

  const handleExpenseDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      const response = await fetch(`${API}/expenses/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setExpenseMessage('Expense deleted successfully!');
        fetchExpenses();
      } else {
        setExpenseMessage(data.message || data.error || 'Failed to delete expense.');
      }
    } catch (error) {
      console.log(error);
      setExpenseMessage('Backend connection failed!');
    }
  };

  // ===============================
  // SALES MANAGEMENT
  // ===============================

  const handleSaleChange = (e) => {
    setSaleForm({
      ...saleForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    setSaleMessage('');

    const saleData = {
      ...saleForm,
      pond_id: saleForm.pond_id ? Number(saleForm.pond_id) : null,
      quantity: Number(saleForm.quantity),
      price_per_kg: Number(saleForm.price_per_kg),
    };

    try {
      const response = await fetch(
        saleEditId
          ? `${API}/sales/${saleEditId}`
          : `${API}/sales`,
        {
          method: saleEditId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(saleData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSaleMessage(
          saleEditId
            ? 'Sale updated successfully!'
            : 'Sale added successfully!'
        );

        setSaleForm({
          pond_id: '',
          fish_name: '',
          quantity: '',
          price_per_kg: '',
          sale_date: '',
        });

        setSaleEditId(null);
        refreshSalesData();
      } else {
        setSaleMessage(data.message || data.error || 'Operation failed.');
      }
    } catch (error) {
      console.log(error);
      setSaleMessage('Backend connection failed!');
    }
  };

  const handleSaleEdit = (sale) => {
    setSaleEditId(sale.id);

    setSaleForm({
      pond_id: sale.pond_id ? String(sale.pond_id) : '',
      fish_name: sale.fish_name,
      quantity: sale.quantity,
      price_per_kg: sale.price_per_kg,
      sale_date: sale.sale_date
        ? String(sale.sale_date).slice(0, 10)
        : '',
    });

    setSaleMessage('Editing Sale ID: ' + sale.id);

    document.getElementById('sales-management').scrollIntoView({
      behavior: 'smooth',
    });
  };

  const cancelSaleEdit = () => {
    setSaleEditId(null);

    setSaleForm({
      pond_id: '',
      fish_name: '',
      quantity: '',
      price_per_kg: '',
      sale_date: '',
    });

    setSaleMessage('');
  };

  const handleSaleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this sale?')) return;

    try {
      const response = await fetch(`${API}/sales/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setSaleMessage('Sale deleted successfully!');
        refreshSalesData();
      } else {
        setSaleMessage(data.message || data.error || 'Failed to delete sale.');
      }
    } catch (error) {
      console.log(error);
      setSaleMessage('Backend connection failed!');
    }
  };

  // ===============================
  // DASHBOARD CALCULATIONS
  // ===============================

  const totalFish = fishStocks.reduce(
    (total, stock) => total + Number(stock.quantity || 0),
    0
  );

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const formatMoney = (amount) =>
    Number(amount || 0).toLocaleString('en-BD', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // ===============================
  // DASHBOARD UI
  // ===============================

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🐟 SFMS</h2>
        <p className="menu-title">MAIN MENU</p>

        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#pond-management">Pond Management</a>
          <a href="#fish-stock-management">Fish Stock</a>
          <a href="#feeding-management">Feeding Records</a>
          <a href="#water-quality-management">Water Quality</a>
          <a href="#expense-management">Expenses</a>
          <a href="#sales-management">Sales</a>
          <a href="#">Reports</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#">Settings</a>
          <a href="#">Logout</a>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your fisheries overview.</p>
          </div>

          <div className="profile">
            <span>Admin</span>
            <div className="avatar">A</div>
          </div>
        </header>

        {/* DASHBOARD STATISTICS */}
        <section className="stats">

          <div className="stat-card">
            <span>Total Ponds</span>
            <h2>{ponds.length}</h2>
            <p>Active ponds</p>
          </div>

          <div className="stat-card">
            <span>Total Fish Stock</span>
            <h2>{totalFish.toLocaleString()}</h2>
            <p>Fish available</p>
          </div>

          <div className="stat-card">
            <span>Monthly Revenue</span>
            <h2>৳ {formatMoney(monthlyRevenue)}</h2>
            <p>This month</p>
          </div>

          <div className="stat-card">
            <span>Total Expenses</span>
            <h2>৳ {formatMoney(totalExpenses)}</h2>
            <p>All recorded expenses</p>
          </div>

        </section>

        {/* POND MANAGEMENT FORM */}
        <section className="panel pond-section" id="pond-management">

          <h3>{editId ? 'Edit Pond' : 'Pond Management - Add New Pond'}</h3>

          <form onSubmit={handleSubmit} className="pond-form">

            <input
              type="text"
              placeholder="Pond Name"
              value={pondName}
              onChange={(e) => setPondName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              min="0.01"
              step="any"
              required
            />

            <input
              type="text"
              placeholder="Fish Type"
              value={fishType}
              onChange={(e) => setFishType(e.target.value)}
              required
            />

            <button type="submit">
              {editId ? 'Update Pond' : 'Add Pond'}
            </button>

            {editId && (
              <button type="button" onClick={cancelEdit}>Cancel</button>
            )}

          </form>

          {message && <p>{message}</p>}

        </section>

        {/* ALL PONDS TABLE */}
        <section className="panel">
          <h3>All Ponds</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond Name</th>
                <th>Location</th>
                <th>Area</th>
                <th>Fish Type</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {ponds.map((pond) => (
                <tr key={pond.id}>
                  <td>{pond.id}</td>
                  <td>{pond.pond_name}</td>
                  <td>{pond.location}</td>
                  <td>{pond.area}</td>
                  <td>{pond.fish_type}</td>
                  <td>
                    <button type="button" onClick={() => handleEdit(pond)}>Edit</button>
                    <button type="button" onClick={() => handleDelete(pond.id)}>Delete</button>
                  </td>
                </tr>
              ))}

              {ponds.length === 0 && (
                <tr><td colSpan="6">No ponds found.</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* FISH STOCK MANAGEMENT FORM */}
        <section className="panel pond-section" id="fish-stock-management">

          <h3>{stockEditId ? 'Edit Fish Stock' : 'Fish Stock Management - Add New Stock'}</h3>

          <form onSubmit={handleStockSubmit} className="pond-form">

            <select
              name="pond_id"
              value={stockForm.pond_id}
              onChange={handleStockChange}
              required
            >
              <option value="">Select Pond</option>
              {ponds.map((pond) => (
                <option key={pond.id} value={pond.id}>{pond.pond_name}</option>
              ))}
            </select>

            <input
              name="fish_name"
              type="text"
              placeholder="Fish Name"
              value={stockForm.fish_name}
              onChange={handleStockChange}
              required
            />

            <input
              name="quantity"
              type="number"
              placeholder="Quantity"
              value={stockForm.quantity}
              onChange={handleStockChange}
              min="1"
              required
            />

            <input
              name="average_weight"
              type="number"
              placeholder="Average Weight"
              value={stockForm.average_weight}
              onChange={handleStockChange}
              min="0.01"
              step="any"
              required
            />

            <input
              name="stocking_date"
              type="date"
              value={stockForm.stocking_date}
              onChange={handleStockChange}
              required
            />

            <button type="submit">
              {stockEditId ? 'Update Fish Stock' : 'Add Fish Stock'}
            </button>

            {stockEditId && (
              <button type="button" onClick={cancelStockEdit}>Cancel</button>
            )}

          </form>

          {stockMessage && <p>{stockMessage}</p>}
        </section>

        {/* ALL FISH STOCKS TABLE */}
        <section className="panel">
          <h3>All Fish Stocks</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond Name</th>
                <th>Fish Name</th>
                <th>Quantity</th>
                <th>Average Weight</th>
                <th>Stocking Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {fishStocks.map((stock) => {
                const pond = ponds.find(
                  (p) => String(p.id) === String(stock.pond_id)
                );

                return (
                  <tr key={stock.id}>
                    <td>{stock.id}</td>
                    <td>{pond ? pond.pond_name : stock.pond_id}</td>
                    <td>{stock.fish_name}</td>
                    <td>{stock.quantity}</td>
                    <td>{stock.average_weight}</td>
                    <td>{stock.stocking_date ? String(stock.stocking_date).slice(0, 10) : ''}</td>
                    <td>
                      <button type="button" onClick={() => handleStockEdit(stock)}>Edit</button>
                      <button type="button" onClick={() => handleStockDelete(stock.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })}

              {fishStocks.length === 0 && (
                <tr><td colSpan="7">No fish stocks found.</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* FEEDING RECORDS FORM */}
        <section className="panel pond-section" id="feeding-management">

          <h3>{feedingEditId ? 'Edit Feeding Record' : 'Feeding Records - Add New Record'}</h3>

          <form onSubmit={handleFeedingSubmit} className="pond-form">

            <select
              name="pond_id"
              value={feedingForm.pond_id}
              onChange={handleFeedingChange}
              required
            >
              <option value="">Select Pond</option>
              {ponds.map((pond) => (
                <option key={pond.id} value={pond.id}>{pond.pond_name}</option>
              ))}
            </select>

            <input
              name="feed_name"
              type="text"
              placeholder="Feed Name"
              value={feedingForm.feed_name}
              onChange={handleFeedingChange}
              required
            />

            <input
              name="quantity"
              type="number"
              placeholder="Feed Quantity (kg)"
              value={feedingForm.quantity}
              onChange={handleFeedingChange}
              min="0.01"
              step="any"
              required
            />

            <input
              name="feeding_date"
              type="date"
              value={feedingForm.feeding_date}
              onChange={handleFeedingChange}
              required
            />

            <button type="submit">
              {feedingEditId ? 'Update Feeding Record' : 'Add Feeding Record'}
            </button>

            {feedingEditId && (
              <button type="button" onClick={cancelFeedingEdit}>Cancel</button>
            )}

          </form>

          {feedingMessage && <p>{feedingMessage}</p>}
        </section>

        {/* ALL FEEDING RECORDS TABLE */}
        <section className="panel">
          <h3>All Feeding Records</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond Name</th>
                <th>Feed Name</th>
                <th>Quantity (kg)</th>
                <th>Feeding Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {feedingRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.pond_name || record.pond_id}</td>
                  <td>{record.feed_name}</td>
                  <td>{record.quantity}</td>
                  <td>{record.feeding_date ? String(record.feeding_date).slice(0, 10) : ''}</td>
                  <td>
                    <button type="button" onClick={() => handleFeedingEdit(record)}>Edit</button>
                    <button type="button" onClick={() => handleFeedingDelete(record.id)}>Delete</button>
                  </td>
                </tr>
              ))}

              {feedingRecords.length === 0 && (
                <tr><td colSpan="6">No feeding records found.</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* WATER QUALITY FORM */}
        <section
          className="panel pond-section"
          id="water-quality-management"
        >

          <h3>
            {waterEditId ? 'Edit Water Quality' : 'Water Quality Monitoring - Add Record'}
          </h3>

          <form onSubmit={handleWaterSubmit} className="pond-form">

            <select
              name="pond_id"
              value={waterForm.pond_id}
              onChange={handleWaterChange}
              required
            >
              <option value="">Select Pond</option>

              {ponds.map((pond) => (
                <option key={pond.id} value={pond.id}>
                  {pond.pond_name}
                </option>
              ))}
            </select>

            <input
              name="ph"
              type="number"
              placeholder="pH Level"
              value={waterForm.ph}
              onChange={handleWaterChange}
              min="0"
              max="14"
              step="0.01"
              required
            />

            <input
              name="temperature"
              type="number"
              placeholder="Temperature (°C)"
              value={waterForm.temperature}
              onChange={handleWaterChange}
              step="0.01"
              required
            />

            <input
              name="dissolved_oxygen"
              type="number"
              placeholder="Dissolved Oxygen (mg/L)"
              value={waterForm.dissolved_oxygen}
              onChange={handleWaterChange}
              min="0"
              step="0.01"
              required
            />

            <input
              name="ammonia"
              type="number"
              placeholder="Ammonia Level"
              value={waterForm.ammonia}
              onChange={handleWaterChange}
              min="0"
              step="0.01"
              required
            />

            <input
              name="measurement_date"
              type="date"
              value={waterForm.measurement_date}
              onChange={handleWaterChange}
              required
            />

            <button type="submit">
              {waterEditId ? 'Update Water Quality' : 'Add Water Quality'}
            </button>

            {waterEditId && (
              <button type="button" onClick={cancelWaterEdit}>
                Cancel
              </button>
            )}

          </form>

          {waterMessage && <p>{waterMessage}</p>}

        </section>

        {/* ALL WATER QUALITY RECORDS TABLE */}
        <section className="panel">
          <h3>All Water Quality Records</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond Name</th>
                <th>pH</th>
                <th>Temperature (°C)</th>
                <th>Dissolved Oxygen</th>
                <th>Ammonia</th>
                <th>Measurement Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {waterRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.pond_name || record.pond_id}</td>
                  <td>{record.ph}</td>
                  <td>{record.temperature}</td>
                  <td>{record.dissolved_oxygen}</td>
                  <td>{record.ammonia}</td>
                  <td>
                    {record.measurement_date
                      ? String(record.measurement_date).slice(0, 10)
                      : ''}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleWaterEdit(record)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleWaterDelete(record.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {waterRecords.length === 0 && (
                <tr>
                  <td colSpan="8">No water quality records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* EXPENSES MANAGEMENT FORM */}
        <section className="panel pond-section" id="expense-management">

          <h3>
            {expenseEditId ? 'Edit Expense' : 'Expenses Management - Add New Expense'}
          </h3>

          <form onSubmit={handleExpenseSubmit} className="pond-form">

            <select
              name="pond_id"
              value={expenseForm.pond_id}
              onChange={handleExpenseChange}
            >
              <option value="">Select Pond (Optional)</option>

              {ponds.map((pond) => (
                <option key={pond.id} value={pond.id}>
                  {pond.pond_name}
                </option>
              ))}
            </select>

            <input
              name="expense_type"
              type="text"
              placeholder="Expense Type (e.g. Fish Feed, Medicine)"
              value={expenseForm.expense_type}
              onChange={handleExpenseChange}
              required
            />

            <input
              name="amount"
              type="number"
              placeholder="Amount (৳)"
              value={expenseForm.amount}
              onChange={handleExpenseChange}
              min="0.01"
              step="0.01"
              required
            />

            <input
              name="expense_date"
              type="date"
              value={expenseForm.expense_date}
              onChange={handleExpenseChange}
              required
            />

            <textarea
              name="description"
              placeholder="Expense Description"
              value={expenseForm.description}
              onChange={handleExpenseChange}
            />

            <button type="submit">
              {expenseEditId ? 'Update Expense' : 'Add Expense'}
            </button>

            {expenseEditId && (
              <button type="button" onClick={cancelExpenseEdit}>
                Cancel
              </button>
            )}

          </form>

          {expenseMessage && <p>{expenseMessage}</p>}

        </section>

        {/* ALL EXPENSES TABLE */}
        <section className="panel">
          <h3>All Expenses</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond</th>
                <th>Expense Type</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.id}</td>
                  <td>{expense.pond_name || 'General'}</td>
                  <td>{expense.expense_type}</td>
                  <td>৳ {formatMoney(expense.amount)}</td>
                  <td>
                    {expense.expense_date
                      ? String(expense.expense_date).slice(0, 10)
                      : ''}
                  </td>
                  <td>{expense.description || '-'}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleExpenseEdit(expense)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExpenseDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {expenses.length === 0 && (
                <tr>
                  <td colSpan="7">No expenses found.</td>
                </tr>
              )}
            </tbody>
          </table>

          <h3>Total Expenses: ৳ {formatMoney(totalExpenses)}</h3>

        </section>

        {/* ===============================
            SALES MANAGEMENT FORM
        =============================== */}

        <section className="panel pond-section" id="sales-management">

          <h3>
            {saleEditId ? 'Edit Sale' : 'Sales Management - Add New Sale'}
          </h3>

          <form onSubmit={handleSaleSubmit} className="pond-form">

            <select
              name="pond_id"
              value={saleForm.pond_id}
              onChange={handleSaleChange}
            >
              <option value="">Select Pond (Optional)</option>

              {ponds.map((pond) => (
                <option key={pond.id} value={pond.id}>
                  {pond.pond_name}
                </option>
              ))}
            </select>

            <input
              name="fish_name"
              type="text"
              placeholder="Fish Name"
              value={saleForm.fish_name}
              onChange={handleSaleChange}
              required
            />

            <input
              name="quantity"
              type="number"
              placeholder="Quantity Sold (kg)"
              value={saleForm.quantity}
              onChange={handleSaleChange}
              min="0.01"
              step="any"
              required
            />

            <input
              name="price_per_kg"
              type="number"
              placeholder="Price Per KG (৳)"
              value={saleForm.price_per_kg}
              onChange={handleSaleChange}
              min="0.01"
              step="0.01"
              required
            />

            <input
              name="sale_date"
              type="date"
              value={saleForm.sale_date}
              onChange={handleSaleChange}
              required
            />

            <button type="submit">
              {saleEditId ? 'Update Sale' : 'Add Sale'}
            </button>

            {saleEditId && (
              <button type="button" onClick={cancelSaleEdit}>
                Cancel
              </button>
            )}

          </form>

          {saleMessage && <p>{saleMessage}</p>}

        </section>

        {/* ALL SALES TABLE */}
        <section className="panel">
          <h3>All Sales Records</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Pond</th>
                <th>Fish Name</th>
                <th>Quantity (kg)</th>
                <th>Price Per KG</th>
                <th>Total Amount</th>
                <th>Sale Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.id}</td>
                  <td>{sale.pond_name || 'General'}</td>
                  <td>{sale.fish_name}</td>
                  <td>{sale.quantity}</td>
                  <td>৳ {formatMoney(sale.price_per_kg)}</td>
                  <td>
                    ৳ {formatMoney(
                      sale.total_amount ??
                      Number(sale.quantity) * Number(sale.price_per_kg)
                    )}
                  </td>
                  <td>
                    {sale.sale_date
                      ? String(sale.sale_date).slice(0, 10)
                      : ''}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleSaleEdit(sale)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSaleDelete(sale.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {sales.length === 0 && (
                <tr>
                  <td colSpan="8">No sales records found.</td>
                </tr>
              )}
            </tbody>
          </table>

          <h3>Total Sales Revenue: ৳ {formatMoney(totalRevenue)}</h3>
        </section>

        {/* RECENT FEEDING AND WATER QUALITY */}
        <section className="content-grid">

          <div className="panel">
            <h3>Recent Feeding Records</h3>

            <table>
              <thead>
                <tr>
                  <th>Pond</th>
                  <th>Feed Name</th>
                  <th>Feed (kg)</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {feedingRecords.slice(0, 5).map((record) => (
                  <tr key={record.id}>
                    <td>{record.pond_name || record.pond_id}</td>
                    <td>{record.feed_name}</td>
                    <td>{record.quantity}</td>
                    <td>
                      {record.feeding_date
                        ? String(record.feeding_date).slice(0, 10)
                        : ''}
                    </td>
                  </tr>
                ))}

                {feedingRecords.length === 0 && (
                  <tr><td colSpan="4">No feeding records yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="panel">
            <h3>Latest Water Quality</h3>

            {waterRecords.length > 0 ? (
              <>
                <div className="quality-item">
                  <span>pH Level</span>
                  <strong>{waterRecords[0].ph}</strong>
                </div>

                <div className="quality-item">
                  <span>Temperature</span>
                  <strong>{waterRecords[0].temperature}°C</strong>
                </div>

                <div className="quality-item">
                  <span>Dissolved Oxygen</span>
                  <strong>{waterRecords[0].dissolved_oxygen} mg/L</strong>
                </div>

                <div className="quality-item">
                  <span>Ammonia</span>
                  <strong>{waterRecords[0].ammonia}</strong>
                </div>

                <div className="quality-status">
                  Latest recorded water measurements
                </div>
              </>
            ) : (
              <p>No water quality data available.</p>
            )}
          </div>

        </section>

      </main>
    </div>
  );
}

export default App;
