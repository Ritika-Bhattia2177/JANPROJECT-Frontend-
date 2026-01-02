/**
 * ProtectedRoute Component - Usage Guide
 * 
 * BEHAVIOR SUMMARY:
 * 
 * 1. UNAUTHENTICATED USERS:
 *    - Redirected to /login
 *    - Original URL saved to redirect back after login
 * 
 * 2. AUTHENTICATED USERS:
 *    - Without role restriction: Access granted
 *    - With role restriction: Must match the specified role
 * 
 * 3. WRONG ROLE:
 *    - Admin accessing student route → Redirected to /admin/dashboard
 *    - Student accessing admin route → Redirected to /student/dashboard
 * 
 * 4. LOADING STATE:
 *    - Shows Loader component while checking auth status
 * 
 * 5. SECURITY FEATURES:
 *    - Token validation on mount
 *    - Automatic logout on invalid token
 *    - Role-based access control
 *    - Protected route history preservation
 * 
 * USAGE EXAMPLES:
 * 
 * // Example 1: Any Authenticated User
 * <Route path="/profile" element={
 *   <ProtectedRoute>
 *     <ProfilePage />
 *   </ProtectedRoute>
 * } />
 * 
 * // Example 2: Student-Only Route
 * <Route path="/student/dashboard" element={
 *   <ProtectedRoute role="student">
 *     <StudentDashboard />
 *   </ProtectedRoute>
 * } />
 * 
 * // Example 3: Admin-Only Route
 * <Route path="/admin/dashboard" element={
 *   <ProtectedRoute role="admin">
 *     <AdminDashboard />
 *   </ProtectedRoute>
 * } />
 * 
 * // Example 4: Multiple Roles Allowed
 * <Route path="/shared/resources" element={
 *   <ProtectedRoute allowedRoles={['student', 'admin']}>
 *     <SharedResources />
 *   </ProtectedRoute>
 * } />
 */

export default {};
