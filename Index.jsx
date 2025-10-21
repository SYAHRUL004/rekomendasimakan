import { useState } from "react";
import { Hero } from "@/components/Hero";
import { ConsultationForm } from "@/components/ConsultationForm";
import { RecommendationResult } from "@/components/RecommendationResult";

const Index = () => {
  const [showForm, setShowForm] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleGetStarted = () => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleFormSubmit = (data) => {
    setFormData(data);
    setShowResult(true);
    setTimeout(() => {
      document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleReset = () => {
    setShowResult(false);
    setFormData(null);
    setShowForm(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={handleGetStarted} />
      
      {showForm && (
        <div id="form-section">
          <ConsultationForm onSubmit={handleFormSubmit} />
        </div>
      )}
      
      {showResult && formData && (
        <div id="result-section">
          <RecommendationResult formData={formData} onReset={handleReset} />
        </div>
      )}
    </div>
  );
};

export default Index;