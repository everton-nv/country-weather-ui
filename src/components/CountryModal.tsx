import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { type Country, type WeatherData } from "../data/countries";
import {
  MapPin,
  Users,
  Globe,
  DollarSign,
  Languages,
  Clock,
  LocateIcon,
  Earth,
  Phone,
  Link,
  Compass,
  Landmark,
  CalendarDays,
  TrendingUp,
  Percent,
  Globe2,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";

interface CountryModalProps {
  country: Country | null;
  isOpen: boolean;
  onClose: () => void;
}

interface WeatherData {
  temp_c: string;
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
  };
  current: {
    last_updated_epoch: number;
    last_updated: string;
    temp_c: number;
    temp_f: number;
    is_day: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    wind_mph: number;
    wind_kph: number;
    wind_degree: number;
    wind_dir: string;
    pressure_mb: number;
    pressure_in: number;
    precip_mm: number;
    precip_in: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    feelslike_f: number;
    windchill_c: number;
    windchill_f: number;
    heatindex_c: number;
    heatindex_f: number;
    dewpoint_c: number;
    dewpoint_f: number;
    vis_km: number;
    vis_miles: number;
    uv: number;
    gust_mph: number;
    gust_kph: number;
    short_rad: number;
    diff_rad: number;
    dni: number;
    gti: number;
  };
}

export const CountryModal = ({
  country,
  isOpen,
  onClose,
}: CountryModalProps) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      if (country && isOpen) {
        try {
          const res = await fetch(
            `http://localhost:3001/weather/${country.name}`
          );
          if (!res.ok) throw new Error("Weather fetch failed");
          const data = await res.json();
          setWeatherData(data);
        } catch (error) {
          console.error(error);
          setWeatherData(null);
        }
      }
    };
    fetchWeather();
  }, [country, isOpen]);

  if (!country) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            {country.name}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 mt-6">
          {/* Country Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Country Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Capital:</span>
                  <span className="font-medium text-foreground">
                    {country.capital}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>Population:</span>
                  <span className="font-medium text-foreground">
                    {country.population}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>Area:</span>
                  <span className="font-medium text-foreground">
                    {country.area}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  <span>Currency:</span>
                  <span className="font-medium text-foreground">
                    {country.currency}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Landmark className="h-4 w-4" />
                  <span>Currency Name:</span>
                  <span className="font-medium text-foreground">
                    {country.currency_name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Phone Code:</span>
                  <span className="font-medium text-foreground">
                    {country.phone_code}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4" />
                  <span>Region:</span>
                  <span className="font-medium text-foreground">
                    {country.region}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4" />
                  <span>Subregion:</span>
                  <span className="font-medium text-foreground">
                    {country.subregion}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <LocateIcon className="h-4 w-4" />
                  <span>Location:</span>
                  <span className="font-medium text-foreground">
                    {country.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Earth className="h-4 w-4" />
                  <span>Latitude:</span>
                  <span className="font-medium text-foreground">
                    {country.latitude}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Earth className="h-4 w-4" />
                  <span>Longitude:</span>
                  <span className="font-medium text-foreground">
                    {country.longitude}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Timezones:</span>
                  <span className="font-medium text-foreground">
                    {country.timezones}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4" />
                  <span>Country Code:</span>
                  <span className="font-medium text-foreground">
                    {country.country_code}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4" />
                  <span>ISO Code:</span>
                  <span className="font-medium text-foreground">
                    {country.international_country_code}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link className="h-4 w-4" />
                  <span>Top-Level Domain:</span>
                  <span className="font-medium text-foreground">
                    {country.url}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4" />
                  <span>Density:</span>
                  <span className="font-medium text-foreground">
                    {country.density}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  <span>GDP per Capita:</span>
                  <span className="font-medium text-foreground">
                    {country.gdp_per_capita}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Percent className="h-4 w-4" />
                  <span>Net Migration:</span>
                  <span className="font-medium text-foreground">
                    {country.net_migration}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  <span>Birthrate:</span>
                  <span className="font-medium text-foreground">
                    {country.birthrate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  <span>Deathrate:</span>
                  <span className="font-medium text-foreground">
                    {country.deathrate}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weather Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-primary" />
                Current Weather in {country.capital}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg">
                  <div className="text-sm text-muted-foreground flex items-center justify-center">
                    <img
                      src={`https:${weatherData?.current.condition.icon}`}
                      alt={weatherData?.current.condition.text}
                      className="w-12 h-12"
                    />
                  </div>
                  <div className="text-4xl mb-2">
                    {weatherData?.current.condition.text}
                  </div>

                  <div className="text-3xl font-bold text-primary">
                    {weatherData?.current.temp_c}°C
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <span className="font-medium">
                      {weatherData?.current.humidity}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Wind Speed</span>
                    </div>
                    <span className="font-medium">
                      {weatherData?.current.wind_kph} km/h
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-red-500" />
                      <span className="text-sm">Pressure</span>
                    </div>
                    <span className="font-medium">
                      {weatherData?.current.pressure_mb} hPa
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Visibility</span>
                    </div>
                    <span className="font-medium">
                      {weatherData?.current.vis_km} km
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">UV Index</span>
                    </div>
                    <span className="font-medium">
                      {weatherData?.current.uv}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};
