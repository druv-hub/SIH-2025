import React from "react";
import Card from "./Card";

const AnimalsTab = ({ animals = {} }) => {
  if (!animals || Object.keys(animals).length === 0) {
    return (
      <Card>
        <p className="text-gray-600">No animal data available.</p>
      </Card>
    );
  }

  // animals coming from backend example:
  // { "Cow": 2, "Goat": 5, "Poultry": 12 }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Animal Inventory */}
      <Card className="md:col-span-2">
        <h3 className="text-xl font-semibold mb-4">Animal Inventory</h3>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Animal</th>
              <th className="py-2">Count</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(animals).map(([animal, count]) => (
              <tr key={animal}>
                <td className="py-2">{animal}</td>
                <td className="py-2">{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Vaccination Schedule (static for now) */}
      <Card>
        <h3 className="text-xl font-semibold mb-4">Vaccination Schedule</h3>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Cow:</strong> FMD Vaccine - Dec 15, 2025</li>
          <li><strong>Goat:</strong> PPR Vaccine - Dec 20, 2025</li>
          <li><strong>Poultry:</strong> Newcastle Disease - Jan 5, 2026</li>
        </ul>
      </Card>

    </div>
  );
};

export default AnimalsTab;
