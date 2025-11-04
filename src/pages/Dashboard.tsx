import { useEffect, useState } from "react";
import { ChartDisplay } from "../components/ChartDisplay";
import { ChartEditor } from "../components/ChartEditor";
import { EmailPrompt } from "../components/EmailPrompt";
import { supabase } from "../services/supabaseClient";

const defaultData = [
  { name: "Agent A", calls: 120 },
  { name: "Agent B", calls: 90 },
  { name: "Agent C", calls: 150 },
];

export const Dashboard = () => {
  const [data, setData] = useState(defaultData);
  const [email, setEmail] = useState<string | null>(null);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    if (email) fetchData(email);
  }, [email]);

  const fetchData = async (email: string) => {
    const { data: existing } = await supabase
      .from("user_charts")
      .select("chart_data")
      .eq("email", email)
      .single();

    if (existing?.chart_data) {
      const confirmOverwrite = confirm("Existing data found. Overwrite?");
      if (!confirmOverwrite) {
        setData(existing.chart_data);
      }
    }
  };

  const handleSave = async (newData: any) => {
    if (!email) return;
    await supabase.from("user_charts").upsert({ email, chart_data: newData });
    alert("Data saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {showPrompt && (
        <EmailPrompt
          onSubmit={(e) => {
            setEmail(e);
            setShowPrompt(false);
          }}
        />
      )}
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">
        Voice Agent Analytics
      </h1>
      <ChartDisplay data={data} />
      <ChartEditor data={data} onSave={handleSave} />
    </div>
  );
};
