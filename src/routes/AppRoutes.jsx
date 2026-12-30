import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Spin } from "antd";

import { PrivateRoute, PublicRoute, RoleRoute } from "./ProtectedRoutes";

// Lazy-loaded pages
const Login        = lazy(() => import("../pages/Login"));
const App          = lazy(() => import("../App"));      
const Dashboard    = lazy(() => import("../pages/dashboard/Dashboard"));
const Users        = lazy(() => import("../pages/user/UserList"));
const Genres        = lazy(() => import("../pages/genres/GenreList"));
const AddGenre        = lazy(() => import("../pages/genres/AddGenre"));
const LanguageList     = lazy(() => import("../pages/language/LanguageList"));
const AddLanguage     = lazy(() => import("../pages/language/AddLanguage"));
const FreeTrialControl     = lazy(() => import("../pages/subscription/FreeTrialControl"));
const PlanTypeList     = lazy(() => import("../pages/subscription/PlanTypeList"));
const AddPlanType     = lazy(() => import("../pages/subscription/AddPlanType"));

const SubscriptionList     = lazy(() => import("../pages/subscription/SubscriptionList"));
const AddPlan     = lazy(() => import("../pages/subscription/AddPlan"));

const Unauthorized = lazy(() => import("../pages/Unauthorized"));
const NotFound     = lazy(() => import("../pages/NotFound"));

// function Loader() {
//   return (
//     <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <Spin size="large" />
//     </div>
//   );
// }

export default function AppRoutes() {
  return (
    <Suspense>
      <Routes>

        {/* ── Public routes (redirect to / if already logged in) ── */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* ── Protected routes (redirect to /login if not logged in) ── */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <App />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
       

          {/* Role-protected: only "admin" or "superadmin" can access /users */}
          <Route
            path="all-users"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <Users />
              </RoleRoute>
            }
          />

            <Route
            path="genre-list"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <Genres />
              </RoleRoute>
            }
          />
           <Route
            path="genre/add"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <AddGenre />
              </RoleRoute>
            }
          />
          <Route
            path="language-list"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <LanguageList />
              </RoleRoute>
            }
          />
           <Route
            path="language/add"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <AddLanguage />
              </RoleRoute>
            }
          />
           <Route
            path="free-trial"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <FreeTrialControl />
              </RoleRoute>
            }
          />


               <Route
            path="subscription/plan-type"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <PlanTypeList />
              </RoleRoute>
            }
          />

            <Route
            path="subscription/plan-type/add"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <AddPlanType />
              </RoleRoute>
            }
          />
          <Route
            path="subscription/plan-type/edit/:id"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <AddPlanType />
              </RoleRoute>
            }
          />

            <Route
            path="user-subscription-plan"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <SubscriptionList />
              </RoleRoute>
            }
          />
           <Route
            path="subscription/user-plan/add"
            element={
              <RoleRoute allowedRoles={["admin", "superadmin"]}>
                <AddPlan />
              </RoleRoute>
            }
          />
        </Route>

          
         

    
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*"  element={<NotFound />} />

      </Routes>
    </Suspense>
  );
}
