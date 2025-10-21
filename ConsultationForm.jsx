import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Activity, Heart, User } from "lucide-react";

export const ConsultationForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    ageGroup: "",
    activityLevel: "",
    healthConditions: [],
  });

  const healthConditionOptions = [
    { id: "diabetes", label: "Diabetes" },
    { id: "hipertensi", label: "Hipertensi" },
    { id: "kolesterol", label: "Kolesterol Tinggi" },
    { id: "asam-urat", label: "Asam Urat" },
    { id: "maag", label: "Maag/GERD" },
    { id: "alergi", label: "Alergi Makanan" },
    { id: "sehat", label: "Tidak Ada" },
  ];

  const handleHealthConditionChange = (conditionId, checked) => {
    setFormData((prev) => ({
      ...prev,
      healthConditions: checked
        ? [...prev.healthConditions, conditionId]
        : prev.healthConditions.filter((id) => id !== conditionId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.ageGroup && formData.activityLevel && formData.healthConditions.length > 0) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.ageGroup && formData.activityLevel && formData.healthConditions.length > 0;

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-3xl text-center">Form Konsultasi</CardTitle>
            <CardDescription className="text-center text-base">
              Isi data di bawah ini untuk mendapatkan rekomendasi makanan yang sesuai
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Age Group */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <User className="text-primary" />
                  <Label className="text-lg font-semibold">Kelompok Usia</Label>
                </div>
                <RadioGroup
                  value={formData.ageGroup}
                  onValueChange={(value) => setFormData({ ...formData, ageGroup: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="remaja" id="remaja" />
                    <Label htmlFor="remaja" className="cursor-pointer">Remaja (11-19 tahun)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dewasa" id="dewasa" />
                    <Label htmlFor="dewasa" className="cursor-pointer">Dewasa (20-59 tahun)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="lansia" id="lansia" />
                    <Label htmlFor="lansia" className="cursor-pointer">Lansia (60+ tahun)</Label>
                  </div>
                </RadioGroup>
                <p className="text-sm text-muted-foreground">
                  *Sistem ini tidak direkomendasikan untuk anak usia 0-10 tahun
                </p>
              </div>

              {/* Activity Level */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Activity className="text-secondary" />
                  <Label className="text-lg font-semibold">Tingkat Aktivitas Fisik</Label>
                </div>
                <RadioGroup
                  value={formData.activityLevel}
                  onValueChange={(value) => setFormData({ ...formData, activityLevel: value })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ringan" id="ringan" />
                    <Label htmlFor="ringan" className="cursor-pointer">
                      Ringan (aktivitas harian minimal, kebanyakan duduk)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sedang" id="sedang" />
                    <Label htmlFor="sedang" className="cursor-pointer">
                      Sedang (olahraga 3-5x seminggu, aktivitas cukup)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="tinggi" id="tinggi" />
                    <Label htmlFor="tinggi" className="cursor-pointer">
                      Tinggi (olahraga intensif setiap hari, pekerjaan fisik berat)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Health Conditions */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Heart className="text-destructive" />
                  <Label className="text-lg font-semibold">Kondisi Kesehatan</Label>
                </div>
                <div className="space-y-3">
                  {healthConditionOptions.map((condition) => (
                    <div key={condition.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={condition.id}
                        checked={formData.healthConditions.includes(condition.id)}
                        onCheckedChange={(checked) =>
                          handleHealthConditionChange(condition.id, checked)
                        }
                      />
                      <Label htmlFor={condition.id} className="cursor-pointer">
                        {condition.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-hero hover:opacity-90 text-primary-foreground font-semibold"
                disabled={!isFormValid}
              >
                Dapatkan Rekomendasi
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};