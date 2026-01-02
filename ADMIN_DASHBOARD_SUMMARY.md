# Admin Dashboard - Quick Reference

## 🎯 What It Does

Admin dashboard for managing student leave requests, viewing test scores, and analyzing performance with charts.

---

## ✅ Features

- **Leave Management** - Approve/reject student leave requests
- **Test Scores** - View all student test results
- **Analytics Charts** - Visual data representation (Bar, Line, Doughnut)
- **Quick Stats** - Total students, tests completed, pending leaves, average score
- **Multi-Tab Interface** - Overview, Leaves, Scores, Analytics

---

## 🚀 Quick Start

### 1. Add to Your App

```javascript
// In App.jsx
import AdminDashboard from './pages/AdminDashboard';

<Route path="/admin/dashboard" element={<AdminDashboard />} />
```

### 2. Install Chart.js

```bash
npm install chart.js react-chartjs-2
```

### 3. Navigate to Dashboard

```javascript
navigate('/admin/dashboard');
```

---

## 📊 Dashboard Tabs

### Overview
- Statistics cards (Students, Tests, Leaves, Avg Score)
- Test completion doughnut chart
- Leave status doughnut chart
- Quick action buttons

### Leave Requests
- Table with all leave requests
- Approve/Reject buttons
- Status badges (Pending/Approved/Rejected)
- Student info with avatars

### Test Scores
- Table with all test results
- MCQ and Coding scores
- Overall percentage
- Pass/Fail indicators
- View details button

### Analytics
- Student performance bar chart
- Monthly trends line chart
- Performance summary (Highest, Lowest, Pass Rate, Avg Time)

---

## 🔌 API Endpoints Required

### 1. Dashboard Data
```
GET /api/admin/dashboard
```

Returns:
```json
{
  "totalStudents": 45,
  "testsCompleted": 120,
  "averageScore": 75,
  "testCompletion": { "completed": 80, "inProgress": 25, "notStarted": 15 },
  "studentPerformance": [...],
  "monthlyTrends": [...],
  "highestScore": 98,
  "lowestScore": 45,
  "passRate": 82,
  "avgTimeTaken": 45
}
```

### 2. Leave Requests
```
GET /api/admin/leaves
```

Returns:
```json
{
  "leaves": [
    {
      "id": "leave_001",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "fromDate": "2025-01-05",
      "toDate": "2025-01-07",
      "days": 3,
      "reason": "Family emergency",
      "status": "pending"
    }
  ]
}
```

### 3. Test Scores
```
GET /api/admin/test-scores
```

Returns:
```json
{
  "scores": [
    {
      "id": "score_001",
      "resultId": "result_001",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "testName": "Full Stack Developer Assessment",
      "mcqScore": 18,
      "mcqTotal": 20,
      "mcqPercentage": 90,
      "codingScore": 40,
      "codingTotal": 50,
      "codingPercentage": 80,
      "overallPercentage": 83,
      "submittedAt": "2025-12-31T10:30:00.000Z"
    }
  ]
}
```

### 4. Update Leave Status
```
PATCH /api/admin/leaves/:leaveId
Body: { "status": "approved" | "rejected" }
```

---

## 🎨 Color Coding

### Status Badges
- 🟡 **Pending** - Orange (#f59e0b)
- 🟢 **Approved** - Green (#10b981)
- 🔴 **Rejected** - Red (#ef4444)

### Pass/Fail
- 🟢 **Pass** - Green (≥60%)
- 🔴 **Fail** - Red (<60%)

---

## 📊 Charts Explained

### Bar Chart - Student Performance
- Compares MCQ vs Coding scores
- Shows top 10 students
- Percentage scale (0-100%)

### Line Chart - Monthly Trends
- Tests conducted per month
- Average scores over time
- Last 6 months data

### Doughnut Charts
1. **Test Completion**
   - Completed (green)
   - In Progress (orange)
   - Not Started (red)

2. **Leave Status**
   - Approved (green)
   - Pending (orange)
   - Rejected (red)

---

## 🔧 Key Functions

### handleLeaveAction
```javascript
const handleLeaveAction = async (leaveId, action) => {
  // Confirmation
  if (!window.confirm(`Are you sure you want to ${action} this leave request?`)) {
    return;
  }
  
  // API call
  await adminAPI.updateLeaveStatus(leaveId, action);
  
  // Update state
  setLeaveRequests(prev => prev.map(leave => 
    leave.id === leaveId ? { ...leave, status: action } : leave
  ));
};
```

### Navigate to Result Details
```javascript
const handleViewDetails = (resultId) => {
  navigate(`/result/${resultId}`);
};
```

---

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px - Full layout
- **Tablet**: 768px - 1024px - Stacked elements
- **Mobile**: < 768px - Single column
- **Small**: < 480px - Minimal padding

---

## 🎯 Common Actions

### Approve a Leave
1. Click **Approve** button
2. Confirm action
3. Status changes to "Approved" (green)
4. Success message shown

### View Test Details
1. Click **View Details** button in scores table
2. Navigates to full result page
3. Shows comprehensive test breakdown

### Refresh Data
1. Click refresh button (if added)
2. Or reload page
3. Fetches latest data from API

---

## ⚠️ Error Handling

```javascript
// Shows error message
if (error) {
  return (
    <div className="error-container">
      <p>Failed to load dashboard data</p>
      <button onClick={fetchDashboardData}>Retry</button>
    </div>
  );
}
```

---

## 🎨 CSS Classes

```css
/* Stats Card */
.stat-card          /* Main card container */
.stat-icon          /* Icon container */
.stat-info          /* Text container */
.stat-value         /* Large number */
.stat-label         /* Description text */

/* Table */
.data-table         /* Table container */
.student-info       /* Avatar + name/email */
.status-badge       /* Colored status badge */
.action-buttons     /* Button group */
.btn-approve        /* Green approve button */
.btn-reject         /* Red reject button */

/* Charts */
.chart-card         /* Chart container */
.chart-container    /* Fixed height wrapper */

/* Tabs */
.dashboard-tabs     /* Tab navigation */
.tab-btn            /* Individual tab */
.tab-btn.active     /* Active tab */
```

---

## 🔥 Pro Tips

1. **Parallel API Calls**: Dashboard fetches all data at once using `Promise.all()`
2. **Optimistic Updates**: UI updates immediately, rolls back on error
3. **Loading States**: Shows spinner while processing actions
4. **Confirmations**: Always asks before approve/reject
5. **Empty States**: Shows helpful messages when no data
6. **Chart Responsiveness**: Charts resize automatically

---

## 🐛 Troubleshooting

### Charts Not Showing
```javascript
// Make sure Chart.js is registered
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);
```

### API Errors
- Check backend endpoints are running
- Verify authentication token
- Check CORS configuration
- Inspect network tab for errors

### Styling Issues
- Import AdminDashboard.css
- Check CSS file path
- Clear browser cache
- Verify all class names match

---

## 📚 Full Documentation

For complete API specifications, backend implementation examples, and advanced features, see:
- **ADMIN_DASHBOARD_GUIDE.md** - Comprehensive guide
- **AdminDashboard.jsx** - Source code with comments
- **AdminDashboard.css** - All styling

---

## 🚀 Next Steps

1. ✅ **Backend** - Implement all API endpoints
2. ✅ **Testing** - Test with real data
3. ✅ **Notifications** - Add email alerts
4. ✅ **Export** - Add CSV/Excel export
5. ✅ **Filters** - Add advanced filtering
6. ✅ **Permissions** - Add role-based access

---

**Need help?** Check ADMIN_DASHBOARD_GUIDE.md for detailed examples and backend code!
