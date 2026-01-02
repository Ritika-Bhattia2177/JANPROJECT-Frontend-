# Admin Dashboard - Complete Guide

## Overview

A comprehensive admin dashboard with leave management, test scores overview, approval/rejection functionality, and analytics charts powered by Chart.js.

---

## Features Implemented

✅ **Leave Requests Management** - View, approve, and reject student leave requests  
✅ **Test Scores Table** - Comprehensive view of all student test results  
✅ **Analytics Charts** - Visual data representation using Chart.js  
✅ **Quick Stats** - Overview cards showing key metrics  
✅ **Multi-Tab Interface** - Organized sections for different functionalities  
✅ **Responsive Design** - Works on all devices  
✅ **Real-time Updates** - Instant feedback on actions  

---

## Dashboard Sections

### 1. Overview Tab
- **Statistics Cards:**
  - Total Students
  - Tests Completed
  - Pending Leaves
  - Average Score

- **Charts:**
  - Test Completion Status (Doughnut Chart)
  - Leave Request Status (Doughnut Chart)

- **Quick Actions:**
  - Review Leave Requests
  - View Test Scores
  - Manage Students
  - Create Test

### 2. Leave Requests Tab
- **Table Columns:**
  - Student Name & Email
  - From Date
  - To Date
  - Number of Days
  - Reason
  - Status (Pending/Approved/Rejected)
  - Actions (Approve/Reject buttons)

- **Features:**
  - Filter by status
  - Approve/Reject with confirmation
  - Real-time status updates
  - Visual status badges

### 3. Test Scores Tab
- **Table Columns:**
  - Student Name & Email
  - Test Name
  - MCQ Score (e.g., 18/20 - 90%)
  - Coding Score (e.g., 40/50 - 80%)
  - Overall Percentage
  - Pass/Fail Status
  - Submission Date
  - View Details Button

- **Features:**
  - Filter by test type (All/MCQ/Coding)
  - Color-coded pass/fail indicators
  - Navigate to detailed results
  - Comprehensive score breakdown

### 4. Analytics Tab
- **Charts:**
  - Student Performance Comparison (Bar Chart)
  - Monthly Trends (Line Chart)

- **Performance Summary:**
  - Highest Score
  - Lowest Score
  - Pass Rate
  - Average Time Taken

---

## Expected API Responses

### 1. Dashboard Data
**Endpoint:** `GET /api/admin/dashboard`

```json
{
  "success": true,
  "totalStudents": 45,
  "testsCompleted": 120,
  "averageScore": 75,
  "testCompletion": {
    "completed": 80,
    "inProgress": 25,
    "notStarted": 15
  },
  "studentPerformance": [
    {
      "studentId": "student_001",
      "name": "John Doe",
      "mcqPercentage": 85,
      "codingPercentage": 90
    },
    {
      "studentId": "student_002",
      "name": "Jane Smith",
      "mcqPercentage": 92,
      "codingPercentage": 88
    }
  ],
  "monthlyTrends": [
    {
      "month": "Oct 2025",
      "tests": 35,
      "averageScore": 72
    },
    {
      "month": "Nov 2025",
      "tests": 42,
      "averageScore": 78
    },
    {
      "month": "Dec 2025",
      "tests": 43,
      "averageScore": 75
    }
  ],
  "highestScore": 98,
  "lowestScore": 45,
  "passRate": 82,
  "avgTimeTaken": 45
}
```

### 2. Leave Requests
**Endpoint:** `GET /api/admin/leaves`

```json
{
  "success": true,
  "leaves": [
    {
      "id": "leave_001",
      "studentId": "student_123",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "fromDate": "2025-01-05T00:00:00.000Z",
      "toDate": "2025-01-07T00:00:00.000Z",
      "days": 3,
      "reason": "Family emergency",
      "status": "pending",
      "appliedAt": "2025-01-01T10:30:00.000Z"
    },
    {
      "id": "leave_002",
      "studentId": "student_124",
      "studentName": "Jane Smith",
      "studentEmail": "jane@example.com",
      "fromDate": "2025-01-10T00:00:00.000Z",
      "toDate": "2025-01-12T00:00:00.000Z",
      "days": 3,
      "reason": "Medical appointment",
      "status": "approved",
      "appliedAt": "2025-01-02T14:20:00.000Z"
    }
  ]
}
```

### 3. Test Scores
**Endpoint:** `GET /api/admin/test-scores`

```json
{
  "success": true,
  "scores": [
    {
      "id": "score_001",
      "resultId": "result_001",
      "studentId": "student_123",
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
    },
    {
      "id": "score_002",
      "resultId": "result_002",
      "studentId": "student_124",
      "studentName": "Jane Smith",
      "studentEmail": "jane@example.com",
      "testName": "Backend Developer Test",
      "mcqScore": 15,
      "mcqTotal": 20,
      "mcqPercentage": 75,
      "codingScore": 35,
      "codingTotal": 50,
      "codingPercentage": 70,
      "overallPercentage": 71,
      "submittedAt": "2025-12-30T15:45:00.000Z"
    }
  ]
}
```

### 4. Update Leave Status
**Endpoint:** `PATCH /api/admin/leaves/:leaveId`

**Request Body:**
```json
{
  "status": "approved"  // or "rejected"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Leave request approved successfully",
  "leave": {
    "id": "leave_001",
    "status": "approved",
    "updatedAt": "2025-12-31T10:30:00.000Z"
  }
}
```

---

## Backend Implementation Example (Node.js/Express)

### Dashboard Endpoint

```javascript
// GET /api/admin/dashboard
router.get('/dashboard', authenticateAdmin, async (req, res) => {
  try {
    // Get total students
    const totalStudents = await Student.countDocuments();
    
    // Get tests completed
    const testsCompleted = await Result.countDocuments({ status: 'completed' });
    
    // Calculate average score
    const avgScoreResult = await Result.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: null,
          avgScore: {
            $avg: {
              $multiply: [
                { $divide: [
                  { $add: ['$mcqScore', '$codingScore'] },
                  { $add: ['$mcqTotalMarks', '$codingTotalMarks'] }
                ]},
                100
              ]
            }
          }
        }
      }
    ]);
    const averageScore = Math.round(avgScoreResult[0]?.avgScore || 0);
    
    // Test completion stats
    const totalTests = await Test.countDocuments();
    const testStats = await Result.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const testCompletion = {
      completed: testStats.find(t => t._id === 'completed')?.count || 0,
      inProgress: testStats.find(t => t._id === 'in_progress')?.count || 0,
      notStarted: totalTests - (testStats.reduce((sum, t) => sum + t.count, 0))
    };
    
    // Student performance
    const studentPerformance = await Result.aggregate([
      { $match: { status: 'completed' } },
      {
        $lookup: {
          from: 'students',
          localField: 'studentId',
          foreignField: '_id',
          as: 'student'
        }
      },
      { $unwind: '$student' },
      {
        $group: {
          _id: '$studentId',
          name: { $first: '$student.name' },
          mcqPercentage: {
            $avg: {
              $multiply: [
                { $divide: ['$mcqScore', '$mcqTotalMarks'] },
                100
              ]
            }
          },
          codingPercentage: {
            $avg: {
              $multiply: [
                { $divide: ['$codingScore', '$codingTotalMarks'] },
                100
              ]
            }
          }
        }
      },
      { $limit: 10 },
      {
        $project: {
          studentId: '$_id',
          name: 1,
          mcqPercentage: { $round: ['$mcqPercentage', 0] },
          codingPercentage: { $round: ['$codingPercentage', 0] }
        }
      }
    ]);
    
    // Monthly trends
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const monthlyTrends = await Result.aggregate([
      {
        $match: {
          status: 'completed',
          submittedAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$submittedAt' },
            month: { $month: '$submittedAt' }
          },
          tests: { $sum: 1 },
          averageScore: {
            $avg: {
              $multiply: [
                { $divide: [
                  { $add: ['$mcqScore', '$codingScore'] },
                  { $add: ['$mcqTotalMarks', '$codingTotalMarks'] }
                ]},
                100
              ]
            }
          }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          month: {
            $concat: [
              { $arrayElemAt: [
                ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                '$_id.month'
              ]},
              ' ',
              { $toString: '$_id.year' }
            ]
          },
          tests: 1,
          averageScore: { $round: ['$averageScore', 0] }
        }
      }
    ]);
    
    // Performance summary
    const allScores = await Result.find({ status: 'completed' });
    const percentages = allScores.map(r => 
      ((r.mcqScore + r.codingScore) / (r.mcqTotalMarks + r.codingTotalMarks)) * 100
    );
    
    const highestScore = Math.round(Math.max(...percentages));
    const lowestScore = Math.round(Math.min(...percentages));
    const passRate = Math.round((percentages.filter(p => p >= 60).length / percentages.length) * 100);
    const avgTimeTaken = Math.round(
      allScores.reduce((sum, r) => sum + (r.mcqTimeSpent + r.codingTimeSpent), 0) / allScores.length / 60
    );
    
    res.json({
      success: true,
      totalStudents,
      testsCompleted,
      averageScore,
      testCompletion,
      studentPerformance,
      monthlyTrends,
      highestScore,
      lowestScore,
      passRate,
      avgTimeTaken
    });
    
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data'
    });
  }
});
```

### Leave Requests Endpoint

```javascript
// GET /api/admin/leaves
router.get('/leaves', authenticateAdmin, async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('studentId', 'name email')
      .sort({ appliedAt: -1 });
    
    const formattedLeaves = leaves.map(leave => ({
      id: leave._id,
      studentId: leave.studentId._id,
      studentName: leave.studentId.name,
      studentEmail: leave.studentId.email,
      fromDate: leave.fromDate,
      toDate: leave.toDate,
      days: leave.days,
      reason: leave.reason,
      status: leave.status,
      appliedAt: leave.appliedAt
    }));
    
    res.json({
      success: true,
      leaves: formattedLeaves
    });
    
  } catch (error) {
    console.error('Get leaves error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch leave requests'
    });
  }
});

// PATCH /api/admin/leaves/:leaveId
router.patch('/leaves/:leaveId', authenticateAdmin, async (req, res) => {
  try {
    const { leaveId } = req.params;
    const { status } = req.body;
    
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be "approved" or "rejected"'
      });
    }
    
    const leave = await Leave.findByIdAndUpdate(
      leaveId,
      { 
        status,
        reviewedBy: req.user.id,
        reviewedAt: new Date()
      },
      { new: true }
    );
    
    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }
    
    // Send notification to student
    // await sendLeaveStatusEmail(leave.studentId, status);
    
    res.json({
      success: true,
      message: `Leave request ${status} successfully`,
      leave: {
        id: leave._id,
        status: leave.status,
        updatedAt: leave.reviewedAt
      }
    });
    
  } catch (error) {
    console.error('Update leave status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update leave status'
    });
  }
});
```

### Test Scores Endpoint

```javascript
// GET /api/admin/test-scores
router.get('/test-scores', authenticateAdmin, async (req, res) => {
  try {
    const results = await Result.find({ status: 'completed' })
      .populate('studentId', 'name email')
      .populate('testId', 'title')
      .sort({ submittedAt: -1 });
    
    const scores = results.map(result => {
      const overallPercentage = Math.round(
        ((result.mcqScore + result.codingScore) / 
         (result.mcqTotalMarks + result.codingTotalMarks)) * 100
      );
      
      return {
        id: result._id,
        resultId: result._id,
        studentId: result.studentId._id,
        studentName: result.studentId.name,
        studentEmail: result.studentId.email,
        testName: result.testId.title,
        mcqScore: result.mcqScore,
        mcqTotal: result.mcqTotalMarks,
        mcqPercentage: Math.round((result.mcqScore / result.mcqTotalMarks) * 100),
        codingScore: result.codingScore,
        codingTotal: result.codingTotalMarks,
        codingPercentage: Math.round((result.codingScore / result.codingTotalMarks) * 100),
        overallPercentage,
        submittedAt: result.submittedAt
      };
    });
    
    res.json({
      success: true,
      scores
    });
    
  } catch (error) {
    console.error('Get test scores error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch test scores'
    });
  }
});
```

---

## Chart.js Integration

### Charts Implemented

1. **Bar Chart - Student Performance Comparison**
   - Shows MCQ vs Coding scores for top students
   - Side-by-side bars for comparison
   - Percentage scale (0-100%)

2. **Line Chart - Monthly Trends**
   - Shows tests conducted and average scores over time
   - Two lines with different colors
   - Fill under lines for better visualization

3. **Doughnut Charts**
   - Test Completion Status
   - Leave Request Status
   - Color-coded segments

### Chart Configuration

```javascript
// Example: Bar Chart
const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Student Performance Comparison',
      font: {
        size: 16,
        weight: 'bold'
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      ticks: {
        callback: function(value) {
          return value + '%';
        }
      }
    }
  }
};
```

---

## Key Features Explained

### 1. Leave Request Management

**Approve Flow:**
```
Admin clicks "Approve" 
  → Confirmation dialog
  → API call to PATCH /admin/leaves/:id
  → Update local state
  → Show success message
  → Badge changes to "Approved" (green)
```

**Reject Flow:**
```
Admin clicks "Reject"
  → Confirmation dialog
  → API call to PATCH /admin/leaves/:id
  → Update local state
  → Show success message
  → Badge changes to "Rejected" (red)
```

### 2. Color-Coded Indicators

**Status Badges:**
- **Pending** - Orange (#f59e0b)
- **Approved** - Green (#10b981)
- **Rejected** - Red (#ef4444)

**Pass/Fail:**
- **Pass** - Green (#10b981) - Score ≥ 60%
- **Fail** - Red (#ef4444) - Score < 60%

### 3. Real-time Updates

- Actions update local state immediately
- No page refresh required
- Optimistic UI updates
- Error handling with rollback

---

## Responsive Design

- **Desktop (>1024px)**: Full layout with side-by-side elements
- **Tablet (768-1024px)**: Stacked elements, scrollable tables
- **Mobile (<768px)**: Single column, touch-friendly buttons
- **Small Mobile (<480px)**: Minimal padding, larger tap targets

---

## Usage

### Navigate to Admin Dashboard

```javascript
// From anywhere in the app
navigate('/admin/dashboard');

// Or use Link component
<Link to="/admin/dashboard">Go to Dashboard</Link>
```

### Refresh Data

```javascript
// Manual refresh button
<button onClick={() => fetchDashboardData()}>
  🔄 Refresh
</button>
```

---

## Testing with Mock Data

```javascript
// Mock dashboard data for testing
const mockDashboardData = {
  totalStudents: 45,
  testsCompleted: 120,
  averageScore: 75,
  testCompletion: {
    completed: 80,
    inProgress: 25,
    notStarted: 15
  },
  studentPerformance: [
    { name: "John Doe", mcqPercentage: 85, codingPercentage: 90 },
    { name: "Jane Smith", mcqPercentage: 92, codingPercentage: 88 }
  ],
  monthlyTrends: [
    { month: "Oct 2025", tests: 35, averageScore: 72 },
    { month: "Nov 2025", tests: 42, averageScore: 78 },
    { month: "Dec 2025", tests: 43, averageScore: 75 }
  ],
  highestScore: 98,
  lowestScore: 45,
  passRate: 82,
  avgTimeTaken: 45
};
```

---

## Future Enhancements

- Export data to CSV/Excel
- Advanced filtering and search
- Bulk actions (approve/reject multiple leaves)
- Email notifications
- Detailed analytics per student
- Custom date range for reports
- Download charts as images
- Schedule automated reports
