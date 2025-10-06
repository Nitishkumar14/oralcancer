import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockPatients, hospitals } from "@/data/mockData";
import { ArrowLeft, Bell, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ManagePatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const patient = mockPatients.find((p) => p.id === id);
  const [assignedHospital, setAssignedHospital] = useState<string>(
    patient?.assignedHospital || ""
  );

  if (!patient || !patient.cancerDetected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Patient not found</p>
      </div>
    );
  }

  const getNearestHospital = () => {
    const match = hospitals.find((h) => h.location === patient.location);
    return match || hospitals[0];
  };

  const nearestHospital = getNearestHospital();

  const handleHospitalAssignment = (hospital: string) => {
    setAssignedHospital(hospital);
    toast({
      title: "Hospital Assigned",
      description: "The patient has been assigned to " + hospital,
    });
  };

  const handleSendNotification = () => {
    if (!assignedHospital) {
      toast({
        title: "Error",
        description: "Please assign a hospital first",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Notification Sent",
      description: `Notification sent to ${patient.name} about their appointment at ${assignedHospital}`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/admin")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Admin Portal
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Manage Patient</h2>
          <p className="text-muted-foreground">
            Assign hospital and send notification
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl">Patient Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <img
                src={patient.photo}
                alt={patient.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
              />
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">{patient.name}</h2>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                  <div>
                    <span className="text-muted-foreground">Age:</span>{" "}
                    <span className="font-medium">{patient.age} years</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Gender:</span>{" "}
                    <span className="font-medium">{patient.gender}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Phone:</span>{" "}
                    <span className="font-medium">{patient.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{patient.location}</span>
                </div>
              </div>
              <div className="ml-auto text-right">
                <div className="text-sm text-muted-foreground mb-1">
                  Cancer Detection
                </div>
                <div className="text-3xl font-bold text-destructive">
                  {patient.cancerPercentage}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Oral Cavity Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {patient.mouthImages.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={img}
                    alt={`Mouth image ${idx + 1}`}
                    className="w-full aspect-[4/3] object-cover rounded-lg border-2 border-border"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-lg" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hospital Assignment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Assign Government Hospital
              </label>
              <Select
                value={assignedHospital || nearestHospital.name}
                onValueChange={handleHospitalAssignment}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select hospital" />
                </SelectTrigger>
                <SelectContent>
                  {hospitals.map((hospital) => (
                    <SelectItem key={hospital.name} value={hospital.name}>
                      {hospital.name} - {hospital.location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {!assignedHospital && (
                <p className="text-xs text-muted-foreground mt-1">
                  Suggested: {nearestHospital.name} (Nearest to patient location)
                </p>
              )}
            </div>

            <Button
              onClick={handleSendNotification}
              className="w-full"
              size="lg"
            >
              <Bell className="mr-2 h-4 w-4" />
              Send Notification to Patient
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ManagePatient;
