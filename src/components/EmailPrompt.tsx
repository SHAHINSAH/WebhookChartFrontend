import { useState } from "react";

interface EmailPromptProps {
  onSubmit: (email: string) => void;
}

export const EmailPrompt: React.FC<EmailPromptProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState("");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Enter your email
        </h2>
        <input
          type="email"
          placeholder="you@example.com"
          className="border w-full px-3 py-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={() => onSubmit(email)}
          disabled={!email}
          className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
