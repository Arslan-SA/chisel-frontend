import { Sun, Cloud, CloudRain, CloudSnow, CloudDrizzle, CloudLightning, Wind, Droplets, Sunrise, Sunset } from 'lucide-react';

const weatherIcons = {
  sunny: Sun,
  clear: Sun,
  cloudy: Cloud,
  overcast: Cloud,
  rain: CloudRain,
  drizzle: CloudDrizzle,
  thunderstorm: CloudLightning,
  snow: CloudSnow,
  fog: Cloud,
  mist: Cloud,
  haze: Cloud,
};

const getWeatherIcon = (condition) => {
  const key = condition.toLowerCase();
  if (key.includes('sun') || key.includes('clear')) return Sun;
  if (key.includes('cloud') || key.includes('overcast')) return Cloud;
  if (key.includes('rain') || key.includes('shower')) return CloudRain;
  if (key.includes('drizzle')) return CloudDrizzle;
  if (key.includes('thunder') || key.includes('storm')) return CloudLightning;
  if (key.includes('snow')) return CloudSnow;
  if (key.includes('fog') || key.includes('mist') || key.includes('haze')) return Cloud;
  return Sun;
};

export const WeatherWidget = ({ 
  city = 'Gurugram, India',
  temperature = 32,
  condition = 'Haze',
  humidity = 48,
  wind = '18 km/h',
  rain = '0%',
  forecast = [],
  className = '',
  compact = false,
  ...props 
}) => {
  const Icon = getWeatherIcon(condition);

  if (compact) {
    return (
      <div className={`card p-4 ${className}`} {...props}>
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-xl bg-[var(--brand-orange-light)] flex items-center justify-center">
              <Icon className="w-8 h-8 text-[var(--brand-orange)]" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[var(--text-primary)]">{temperature}°</span>
              <span className="text-sm text-[var(--text-secondary)]">{condition}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{city}</p>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <Droplets className="w-3 h-3" />
              <span>{humidity}%</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <Wind className="w-3 h-3" />
              <span>{wind}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`card ${className}`} {...props}>
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Weather</h3>
            <p className="text-sm text-[var(--text-secondary)]">{city}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[var(--bg-app)] rounded-full text-sm text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Live
          </div>
        </div>
      </div>
      
      <div className="card-body">
        <div className="flex items-start gap-6 mb-6">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-xl bg-[var(--brand-orange-light)] flex items-center justify-center">
              <Icon className="w-12 h-12 text-[var(--brand-orange)]" />
            </div>
          </div>
          <div className="flex-1 pt-2">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-[var(--text-primary)]">{temperature}°</span>
              <span className="text-lg text-[var(--text-secondary)]">{condition}</span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[var(--text-muted)]" />
                <span>Humidity <span className="font-medium text-[var(--text-primary)]">{humidity}%</span></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-[var(--text-muted)]" />
                <span>Wind <span className="font-medium text-[var(--text-primary)]">{wind}</span></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </span>
                <span>Rain <span className="font-medium text-[var(--text-primary)]">{rain}</span></span>
              </div>
            </div>
          </div>
        </div>

        {forecast.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-[var(--text-primary)] mb-3">5-Day Forecast</h4>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {forecast.map((day, index) => (
                <div key={index} className="flex-shrink-0 flex flex-col items-center gap-2 w-20">
                  <span className="text-sm font-medium text-[var(--text-primary)]">{day.day}</span>
                  <div className="w-12 h-12 rounded-lg bg-[var(--bg-app)] flex items-center justify-center">
                    {(() => {
                      const ForecastIcon = getWeatherIcon(day.icon || 'sunny');
                      return <ForecastIcon className="w-6 h-6 text-[var(--brand-orange)]" />;
                    })()}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-medium text-[var(--text-primary)]">{day.high}°</span>
                    <span className="text-xs text-[var(--text-muted)]">{day.low}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const WeatherCard = ({ 
  city = 'Gurugram, India',
  temperature = 32,
  condition = 'Haze',
  humidity = 48,
  wind = '18 km/h',
  icon = 'haze',
  className = '',
  ...props 
}) => {
  const Icon = getWeatherIcon(icon);

  return (
    <div className={`card p-4 ${className}`} {...props}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Weather</p>
          <p className="text-sm font-medium text-[var(--text-primary)] mt-0.5">{city}</p>
        </div>
        <div className="w-14 h-14 rounded-xl bg-[var(--brand-orange-light)] flex items-center justify-center">
          <Icon className="w-7 h-7 text-[var(--brand-orange)]" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-[var(--text-primary)]">{temperature}°</span>
        <span className="text-sm text-[var(--text-secondary)] pt-2">{condition}</span>
      </div>
      <div className="mt-4 flex gap-6 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-1">
          <Droplets className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <span>{humidity}% Humidity</span>
        </div>
        <div className="flex items-center gap-1">
          <Wind className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <span>{wind}</span>
        </div>
      </div>
    </div>
  );
};

export const CurrentWeather = ({ 
  temperature = 32,
  condition = 'Haze',
  humidity = 48,
  wind = '18 km/h',
  icon = 'haze',
  className = '',
  ...props 
}) => {
  const Icon = getWeatherIcon(icon);

  return (
    <div className={`flex items-center gap-4 ${className}`} {...props}>
      <div className="w-16 h-16 rounded-xl bg-[var(--brand-orange-light)] flex items-center justify-center flex-shrink-0">
        <Icon className="w-8 h-8 text-[var(--brand-orange)]" />
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[var(--text-primary)]">{temperature}°</span>
          <span className="text-sm text-[var(--text-secondary)]">{condition}</span>
        </div>
        <div className="flex gap-4 text-xs text-[var(--text-secondary)] mt-1">
          <div className="flex items-center gap-1">
            <Droplets className="w-3 h-3" />
            <span>{humidity}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Wind className="w-3 h-3" />
            <span>{wind}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ForecastList = ({ 
  forecast = [],
  className = '',
  horizontal = true,
  ...props 
}) => (
  <div className={`${horizontal ? 'flex gap-4 overflow-x-auto pb-2' : 'grid grid-cols-5 gap-4'} ${className}`} {...props}>
    {forecast.map((day, index) => (
      <div key={index} className={`${horizontal ? 'flex-shrink-0' : ''} flex flex-col items-center gap-2 ${horizontal ? 'w-20' : ''}`}>
        <span className="text-sm font-medium text-[var(--text-primary)]">{day.day}</span>
        <div className="w-12 h-12 rounded-lg bg-[var(--bg-app)] flex items-center justify-center">
          {(() => {
            const ForecastIcon = getWeatherIcon(day.icon || 'sunny');
            return <ForecastIcon className="w-6 h-6 text-[var(--brand-orange)]" />;
          })()}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-medium text-[var(--text-primary)]">{day.high}°</span>
          <span className="text-xs text-[var(--text-muted)]">{day.low}°</span>
        </div>
      </div>
    ))}
  </div>
);