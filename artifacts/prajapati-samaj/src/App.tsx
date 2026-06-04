import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { setAuthTokenGetter } from "@workspace/api-client-react";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Layout } from "@/components/layout/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

// Setup API client auth token getter
setAuthTokenGetter(() => localStorage.getItem('ps_token'));

const queryClient = new QueryClient();

// Placeholder components for pages until they are built
const Login = () => <div className="p-8 text-center">Login Page</div>;
const Register = () => <div className="p-8 text-center">Register Page</div>;
const Profiles = () => <div className="p-8 text-center">Profiles Page</div>;
const ProfileDetail = () => <div className="p-8 text-center">Profile Detail Page</div>;
const Membership = () => <div className="p-8 text-center">Membership Page</div>;
const Business = () => <div className="p-8 text-center">Business Page</div>;
const BusinessList = () => <div className="p-8 text-center">Business List Page</div>;
const Stories = () => <div className="p-8 text-center">Stories Page</div>;
const Events = () => <div className="p-8 text-center">Events Page</div>;
const Blog = () => <div className="p-8 text-center">Blog Page</div>;
const BlogPost = () => <div className="p-8 text-center">Blog Post Page</div>;
const Contact = () => <div className="p-8 text-center">Contact Page</div>;
const Interests = () => <div className="p-8 text-center">Interests Page</div>;
const AdminLogin = () => <div className="p-8 text-center">Admin Login Page</div>;
const AdminDashboard = () => <div className="p-8 text-center">Admin Dashboard</div>;

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/profiles" component={Profiles} />
        <Route path="/profiles/:id" component={ProfileDetail} />
        <Route path="/membership" component={Membership} />
        <Route path="/business" component={Business} />
        <Route path="/business/list" component={BusinessList} />
        <Route path="/stories" component={Stories} />
        <Route path="/events" component={Events} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:id" component={BlogPost} />
        <Route path="/contact" component={Contact} />
        <Route path="/interests" component={Interests} />
        <Route path="/admin-secret-prajapati" component={AdminLogin} />
        <Route path="/admin" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
