import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Crop, Sprout } from "lucide-react";
import Card from "./Card";

const FarmCard = ({ farm }) => {
  const { t } = useTranslation();

  return (
    <Link to={`/farm/${farm.id}`}>
      <Card className="p-6 cursor-pointer group relative overflow-hidden">
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{farm.name}</h2>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Sprout className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <MapPin size={16} />
            <p className="text-sm">{farm.location}</p>
          </div>

          <div className="space-y-3 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center">
                <Crop size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{t("farm_card.size")}</p>
                <p className="text-sm font-semibold text-foreground">{farm.size} {t("farm_detail.acres")}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center">
                <Sprout size={16} className="text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{t("farm_card.main_crop")}</p>
                <p className="text-sm font-semibold text-foreground">{farm.crops?.[0] || "—"}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">{t("farm_card.soil")}</p>
              <p className="text-sm font-medium text-foreground">{farm.soil}</p>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default FarmCard;
