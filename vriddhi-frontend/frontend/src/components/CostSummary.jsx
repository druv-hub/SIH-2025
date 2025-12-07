import React from "react";
import { useTranslation } from "react-i18next";
import Card from "./Card";

const CostSummary = ({ results }) => {
  const { t } = useTranslation();

  if (!results) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold mb-4">{t("cost_summary.title")}</h2>
        <p className="text-gray-500">{t("cost_summary.click_calculate")}</p>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-4">{t("cost_summary.title")}</h2>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span>{t("cost_summary.labor")}:</span>
          <span className="font-medium">₹{results.labor.cost}</span>
        </div>

        <div className="flex justify-between">
          <span>{t("cost_summary.seeds")}:</span>
          <span className="font-medium">₹{results.seeds.cost}</span>
        </div>

        <div className="flex justify-between">
          <span>{t("cost_summary.equipment")}:</span>
          <span className="font-medium">
            ₹{results.equipment.total_cost}
          </span>
        </div>

        <div className="flex justify-between">
          <span>{t("cost_summary.animal_care")}:</span>
          <span className="font-medium">
            ₹{results.animals.total}
          </span>
        </div>

        <hr className="my-2" />

        <div className="flex justify-between text-xl font-bold">
          <span>{t("cost_summary.total_estimate")}:</span>
          <span>₹{results.total_cost}</span>
        </div>
      </div>
    </Card>
  );
};

export default CostSummary;
