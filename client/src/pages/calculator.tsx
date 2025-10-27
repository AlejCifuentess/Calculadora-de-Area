import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TheoryTab from "@/components/TheoryTab";
import PracticeTab from "@/components/PracticeTab";
import { Calculator } from "lucide-react";

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState("practice");

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8 space-y-2">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Calculator className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold" data-testid="text-app-title">
              Calculadora de Áreas Geométricas
            </h1>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Aprende y practica el cálculo de áreas de figuras geométricas básicas
          </p>
        </div>

        <Card className="shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger value="theory" className="text-base" data-testid="tab-theory">
                Teoría
              </TabsTrigger>
              <TabsTrigger value="practice" className="text-base" data-testid="tab-practice">
                Práctica
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="theory" className="mt-0">
                <TheoryTab />
              </TabsContent>
              
              <TabsContent value="practice" className="mt-0">
                <PracticeTab />
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
