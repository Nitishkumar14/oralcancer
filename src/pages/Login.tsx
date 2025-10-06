import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { UserRole } from "@/types/patient";
import { useToast } from "@/hooks/use-toast";
import { Activity } from "lucide-react";

const Login = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = () => {
    if (!selectedRole) {
      toast({
        title: "Error",
        description: "Please select a role",
        variant: "destructive",
      });
      return;
    }

    const success = login(username, password, selectedRole);
    if (success) {
      toast({
        title: "Login Successful",
        description: `Welcome ${selectedRole}!`,
      });
      navigate(selectedRole === "admin" ? "/admin" : "/doctor");
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <Card className="w-full max-w-md shadow-lg border-2">
        <CardHeader className="space-y-3 text-center pb-8">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-2">
            <Activity className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-3xl font-bold">Oral Cancer Detection</CardTitle>
          <CardDescription className="text-base">
            Select your role to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!selectedRole ? (
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-32 flex flex-col gap-3 hover:border-primary hover:bg-primary/5 transition-all"
                onClick={() => setSelectedRole("admin")}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨‍💼</span>
                </div>
                <span className="text-lg font-semibold">Admin</span>
              </Button>
              <Button
                variant="outline"
                className="h-32 flex flex-col gap-3 hover:border-primary hover:bg-primary/5 transition-all"
                onClick={() => setSelectedRole("doctor")}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨‍⚕️</span>
                </div>
                <span className="text-lg font-semibold">Doctor</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center pb-2">
                <p className="text-sm text-muted-foreground">Logging in as</p>
                <p className="text-lg font-semibold capitalize">{selectedRole}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedRole(null)}
                  className="mt-2"
                >
                  Change Role
                </Button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Username</label>
                  <Input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <Button onClick={handleLogin} className="w-full" size="lg">
                Login
              </Button>
              <div className="text-xs text-center text-muted-foreground bg-muted/50 p-3 rounded-md">
                <p className="font-semibold mb-1">Demo Credentials:</p>
                <p>Admin: admin / admin123</p>
                <p>Doctor: doctor / doctor123</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
