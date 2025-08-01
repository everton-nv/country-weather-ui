import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { type Country } from "../data/countries";
import { MapPin } from "lucide-react";

interface CountryCardProps {
  country: Country;
  onClick: () => void;
}

export const CountryCard = ({ country, onClick }: CountryCardProps) => {
  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border/50 hover:border-primary/30"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="font-semibold text-lg text-foreground">
                {country.name}
              </h3>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{country.capital}</span>
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs bg-blue-200">
            {country.region}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};
