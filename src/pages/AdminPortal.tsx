import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { mockPatients } from "@/data/mockData";
import { LogOut, MapPin, User, Settings } from "lucide-react";
import { Patient } from "@/types/patient";

const AdminPortal = () => {
  const [patients] = useState<Patient[]>(
    mockPatients.filter((p) => p.cancerDetected)
  );
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleManage = (patientId: string) => {
    navigate(`/admin/manage/${patientId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Portal</h1>
              <p className="text-sm text-muted-foreground">Welcome, {user?.username}</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Cancer Detected Cases</h2>
          <p className="text-muted-foreground">
            Manage hospital assignments and notifications
          </p>
        </div>

        {patients.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground">No cancer cases detected yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {patients.map((patient) => (
              <Card key={patient.id} className="overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <div className="flex items-center gap-4">
                    <img
                      src={patient.photo}
                      alt={patient.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                    />
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{patient.name}</CardTitle>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{patient.age} years</span>
                        <span>•</span>
                        <span>{patient.gender}</span>
                        <span>•</span>
                        <span>{patient.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                        <MapPin className="h-4 w-4" />
                        <span>{patient.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1">
                        Cancer Detection
                      </div>
                      <div className="text-2xl font-bold text-destructive mb-3">
                        {patient.cancerPercentage}%
                      </div>
                      <Button onClick={() => handleManage(patient.id)} size="lg">
                        <Settings className="mr-2 h-4 w-4" />
                        Manage
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPortal;
