import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPatients } from "@/data/mockData";
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [patient, setPatient] = useState(mockPatients.find((p) => p.id === id));
  const [showResult, setShowResult] = useState(false);

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Patient not found</p>
      </div>
    );
  }

  const handleDetection = (detected: boolean) => {
    const percentage = detected ? Math.floor(Math.random() * 30) + 70 : 0;
    setPatient({
      ...patient,
      cancerDetected: detected,
      cancerPercentage: percentage,
    });
    setShowResult(true);

    toast({
      title: detected ? "Cancer Detected" : "No Cancer Detected",
      description: detected
        ? `AI Confidence: ${percentage}%`
        : "Patient data will be removed from the system",
      variant: detected ? "destructive" : "default",
    });

    if (!detected) {
      setTimeout(() => {
        navigate("/doctor");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/doctor")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Patient List
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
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
            <CardTitle>AI Detection Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!showResult ? (
              <div className="flex gap-4">
                <Button
                  onClick={() => handleDetection(true)}
                  variant="destructive"
                  size="lg"
                  className="flex-1 h-16"
                >
                  <XCircle className="mr-2 h-5 w-5" />
                  Cancer Detected
                </Button>
                <Button
                  onClick={() => handleDetection(false)}
                  className="flex-1 h-16 bg-success hover:bg-success/90"
                  size="lg"
                >
                  <CheckCircle className="mr-2 h-5 w-5" />
                  No Cancer Detected
                </Button>
              </div>
            ) : (
              <div
                className={`p-6 rounded-lg border-2 ${
                  patient.cancerDetected
                    ? "bg-destructive/10 border-destructive"
                    : "bg-success/10 border-success"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  {patient.cancerDetected ? (
                    <XCircle className="h-6 w-6 text-destructive" />
                  ) : (
                    <CheckCircle className="h-6 w-6 text-success" />
                  )}
                  <h3 className="text-xl font-bold">
                    {patient.cancerDetected ? "Cancer Detected" : "No Cancer Detected"}
                  </h3>
                </div>
                {patient.cancerDetected && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">AI Confidence Level</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-background rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-destructive h-full transition-all duration-1000"
                          style={{ width: `${patient.cancerPercentage}%` }}
                        />
                      </div>
                      <span className="text-2xl font-bold">{patient.cancerPercentage}%</span>
                    </div>
                    <p className="mt-4 text-sm">
                      This case has been automatically forwarded to the Admin Portal for hospital
                      assignment and further action.
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default PatientDetails;
