export type WeatherEffectType =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'snow'
  | 'thunder'
  | 'fog';

export function classifyCondition(condition: string): WeatherEffectType {
  const text = condition.toLowerCase();
  if (text.includes('thunder')) {
    return 'thunder';
  }
  if (
    text.includes('snow') ||
    text.includes('sleet') ||
    text.includes('blizzard') ||
    text.includes('ice') ||
    text.includes('flurr')
  ) {
    return 'snow';
  }
  if (text.includes('rain') || text.includes('drizzle') || text.includes('shower')) {
    return 'rain';
  }
  if (text.includes('fog') || text.includes('mist') || text.includes('haze')) {
    return 'fog';
  }
  if (text.includes('cloud') || text.includes('overcast')) {
    return 'clouds';
  }
  return 'clear';
}