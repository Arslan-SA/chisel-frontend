import { forwardRef, useState, useEffect, useRef } from 'react';

export const DonutChart = forwardRef((
  { 
    data = [], 
    size = 120, 
    strokeWidth = 16,
    centerContent,
    className = '',
    showLegend = true,
    legendPosition = 'right',
    gap = 2,
    startAngle = -90,
    animate = true,
    ...props 
  }, ref
) => {
  const svgRef = useRef(null);
  const [animatedValues, setAnimatedValues] = useState(data.map(() => 0));

  useEffect(() => {
    if (!animate) {
      setAnimatedValues(data.map(d => d.value || 0));
      return;
    }

    const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
    if (total === 0) {
      setAnimatedValues(data.map(() => 0));
      return;
    }

    const steps = 60;
    let currentStep = 0;
    const targetValues = data.map(d => (d.value || 0) / total * 100);

    const interval = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / steps, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setAnimatedValues(targetValues.map(v => v * easedProgress));
      if (currentStep >= steps) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [data, animate]);

  const total = data.reduce((sum, d) => sum + (d.value || 0), 0);

  const getPathData = (index) => {
    let currentAngle = startAngle;
    for (let i = 0; i < index; i++) {
      const value = animatedValues[i];
      currentAngle += (value / 100) * 360 + gap;
    }
    const value = animatedValues[index];
    const angle = (value / 100) * 360;
    const startX = size / 2 + (size / 2 - strokeWidth) * Math.cos((currentAngle * Math.PI) / 180);
    const startY = size / 2 + (size / 2 - strokeWidth) * Math.sin((currentAngle * Math.PI) / 180);
    const endAngle = currentAngle + angle;
    const endX = size / 2 + (size / 2 - strokeWidth) * Math.cos((endAngle * Math.PI) / 180);
    const endY = size / 2 + (size / 2 - strokeWidth) * Math.sin((endAngle * Math.PI) / 180);
    const largeArcFlag = angle > 180 ? 1 : 0;
    return `M ${startX} ${startY} A ${size / 2 - strokeWidth} ${size / 2 - strokeWidth} 0 ${largeArcFlag} 1 ${endX} ${endY}`;
  };

  const LegendItem = ({ color, label, value, percentage }) => (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
      <span className="text-sm text-[var(--text-secondary)]">{label}</span>
      <span className="text-sm font-mono font-medium text-[var(--text-primary)] ml-auto">
        {value} ({percentage.toFixed(1)}%)
      </span>
    </div>
  );

  return (
    <div ref={ref} className={`inline-flex ${className}`} {...props}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg ref={svgRef} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {data.map((item, index) => (
            <path
              key={index}
              d={getPathData(index)}
              stroke={item.color || '#9CA3AF'}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
            />
          ))}
          {centerContent ? (
            <foreignObject x={size * 0.15} y={size * 0.15} width={size * 0.7} height={size * 0.7}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                {centerContent}
              </div>
            </foreignObject>
          ) : (
            <text
              x={size / 2}
              y={size / 2}
              dominantBaseline="middle"
              textAnchor="middle"
              className="font-bold fill-[var(--text-primary)]"
              style={{ fontSize: size * 0.18 }}
            >
              {total}
            </text>
          )}
        </svg>
      </div>
      {showLegend && (
        <div className={legendPosition === 'right' ? 'ml-4 flex-1' : 'mt-4'}>
          {data.map((item, index) => (
            <LegendItem
              key={index}
              color={item.color || '#9CA3AF'}
              label={item.label}
              value={item.value || 0}
              percentage={animatedValues[index] || 0}
            />
          ))}
        </div>
      )}
    </div>
  );
});

DonutChart.displayName = 'DonutChart';

export const DonutChartWithCenter = ({ 
  data = [], 
  size = 120, 
  strokeWidth = 16,
  centerValue,
  centerLabel,
  centerSubLabel,
  className = '',
  showLegend = true,
  legendPosition = 'right',
  gap = 2,
  animate = true,
  ...props 
}) => {
  const centerContent = centerValue ? (
    <div className="flex flex-col items-center justify-center text-center">
      <span className="font-bold text-[var(--text-primary)]" style={{ fontSize: size * 0.22 }}>
        {centerValue}
      </span>
      {centerLabel && (
        <span className="text-[var(--text-secondary)]" style={{ fontSize: size * 0.09 }}>
          {centerLabel}
        </span>
      )}
      {centerSubLabel && (
        <span className="text-[var(--text-muted)]" style={{ fontSize: size * 0.07 }}>
          {centerSubLabel}
        </span>
      )}
    </div>
  ) : null;

  return (
    <DonutChart
      data={data}
      size={size}
      strokeWidth={strokeWidth}
      centerContent={centerContent}
      className={className}
      showLegend={showLegend}
      legendPosition={legendPosition}
      gap={gap}
      animate={animate}
      {...props}
    />
  );
};

export const SemiDonutChart = forwardRef((
  { 
    data = [], 
    size = 120, 
    strokeWidth = 16,
    centerContent,
    className = '',
    showLegend = true,
    animate = true,
    ...props 
  }, ref
) => {
  const svgRef = useRef(null);
  const [animatedValues, setAnimatedValues] = useState(data.map(() => 0));

  useEffect(() => {
    if (!animate) {
      setAnimatedValues(data.map(d => d.value || 0));
      return;
    }

    const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
    if (total === 0) return;

    const steps = 60;
    let currentStep = 0;
    const targetValues = data.map(d => d.value || 0);

    const interval = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / steps, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setAnimatedValues(targetValues.map(v => v * easedProgress));
      if (currentStep >= steps) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [data, animate]);

  const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
  const radius = size / 2 - strokeWidth;
  const centerX = size / 2;
  const centerY = size;

  const getPathData = (index) => {
    let currentAngle = 180;
    for (let i = 0; i < index; i++) {
      currentAngle += (animatedValues[i] / total) * 180;
    }
    const value = animatedValues[index];
    const angle = (value / total) * 180;
    const startX = centerX + radius * Math.cos((currentAngle * Math.PI) / 180);
    const startY = centerY + radius * Math.sin((currentAngle * Math.PI) / 180);
    const endAngle = currentAngle + angle;
    const endX = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
    const endY = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
    const largeArcFlag = angle > 180 ? 1 : 0;
    return `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`;
  };

  return (
    <div ref={ref} className={`inline-flex ${className}`} {...props}>
      <div className="relative" style={{ width: size, height: size / 2 + strokeWidth / 2 }}>
        <svg ref={svgRef} width={size} height={size / 2 + strokeWidth / 2} viewBox={`0 0 ${size} ${size / 2 + strokeWidth / 2}`}>
          {data.map((item, index) => (
            <path
              key={index}
              d={getPathData(index)}
              stroke={item.color || '#9CA3AF'}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
            />
          ))}
          {centerContent && (
            <foreignObject x={size * 0.15} y={size * 0.2} width={size * 0.7} height={size * 0.5}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                {centerContent}
              </div>
            </foreignObject>
          )}
        </svg>
      </div>
      {showLegend && (
        <div className="ml-4 flex-1">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color || '#9CA3AF' }} />
              <span className="text-sm text-[var(--text-secondary)]">{item.label}</span>
              <span className="text-sm font-mono font-medium text-[var(--text-primary)] ml-auto">
                {item.value || 0} ({(item.value / total * 100).toFixed(1)}%)
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

SemiDonutChart.displayName = 'SemiDonutChart';

export const GaugeChart = ({ 
  value = 0, 
  max = 100, 
  size = 200, 
  strokeWidth = 20,
  segments = [
    { to: 33, color: '#EF4444', label: 'Low' },
    { to: 66, color: '#F59E0B', label: 'Medium' },
    { to: 100, color: '#10B981', label: 'High' }
  ],
  showValue = true,
  label,
  className = '',
  ...props 
}) => {
  const percentage = Math.min(Math.max(value / max, 0), 1);
  const radius = size / 2 - strokeWidth;
  const centerX = size / 2;
  const centerY = size;
  const circumference = 2 * Math.PI * radius;
  const startAngle = -Math.PI;
  const endAngle = startAngle + percentage * Math.PI;

  const getSegmentPath = (startPct, endPct) => {
    const startA = startAngle + startPct * Math.PI;
    const endA = startAngle + endPct * Math.PI;
    const startX = centerX + radius * Math.cos(startA);
    const startY = centerY + radius * Math.sin(startA);
    const endX = centerX + radius * Math.cos(endA);
    const endY = centerY + radius * Math.sin(endA);
    const largeArc = endPct - startPct > 0.5 ? 1 : 0;
    return `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY}`;
  };

  let lastPct = 0;
  const segmentPaths = segments.map(seg => {
    const path = getSegmentPath(lastPct, seg.to / 100);
    lastPct = seg.to / 100;
    return { ...seg, path };
  });

  return (
    <div className={`inline-flex ${className}`} {...props}>
      <svg width={size} height={size / 2 + strokeWidth / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + strokeWidth / 2 + 30}`}>
        {segmentPaths.map((seg, i) => (
          <path
            key={i}
            d={seg.path}
            stroke={seg.color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <path
          d={`M ${centerX} ${centerY} L ${centerX + radius * Math.cos(endAngle)} ${centerY + radius * Math.sin(endAngle)}`}
          stroke="#1A1A2E"
          strokeWidth={strokeWidth * 0.6}
          fill="none"
          strokeLinecap="round"
        />
        <circle
          cx={centerX}
          cy={centerY}
          r={strokeWidth * 0.6}
          fill="#1A1A2E"
        />
        {showValue && (
          <text
            x={centerX}
            y={centerY - radius * 0.3}
            dominantBaseline="middle"
            textAnchor="middle"
            className="font-bold fill-[var(--text-primary)]"
            style={{ fontSize: size * 0.15 }}
          >
            {value}{max !== 100 && `/${max}`}
          </text>
        )}
      </svg>
      {label && (
        <div className="text-center mt-2">
          <p className="text-sm text-[var(--text-secondary)]">{label}</p>
        </div>
      )}
    </div>
  );
};

export const ProgressRing = ({ 
  progress = 0, 
  size = 80, 
  strokeWidth = 6,
  trackColor = 'var(--border)',
  progressColor = 'var(--brand-orange)',
  showValue = true,
  className = '',
  ...props 
}) => {
  const radius = size / 2 - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={`inline-flex ${className}`} {...props}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-bold text-[var(--text-primary)]" style={{ fontSize: size * 0.2 }}>
            {progress.toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );
};

