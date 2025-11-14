export const trainData = [
  {
    id: 1,
    number: '12951',
    name: 'Mumbai Rajdhani',
    type: 'Rajdhani',
    departure: { time: '16:55', station: 'NDLS' },
    arrival: { time: '08:35', station: 'CSMT' },
    duration: '15h 40m',
    platform: '16',
    availability: {
      SL: { available: 45, price: 485 },
      '3A': { available: 12, price: 1285 },
      '2A': { available: 8, price: 1845 },
      '1A': { available: 2, price: 3105 }
    }
  },
  {
    id: 2,
    number: '12009',
    name: 'Shatabdi Express',
    type: 'Shatabdi',
    departure: { time: '06:00', station: 'NDLS' },
    arrival: { time: '14:25', station: 'CSMT' },
    duration: '8h 25m',
    platform: '12',
    availability: {
      CC: { available: 25, price: 755 },
      '2S': { available: 18, price: 285 }
    }
  },
  {
    id: 3,
    number: '12137',
    name: 'Punjab Mail',
    type: 'Express',
    departure: { time: '19:15', station: 'NDLS' },
    arrival: { time: '11:40', station: 'CSMT' },
    duration: '16h 25m',
    platform: '8',
    availability: {
      SL: { available: 62, price: 425 },
      '3A': { available: 18, price: 1125 },
      '2A': { available: 5, price: 1625 }
    }
  },
  {
    id: 4,
    number: '22221',
    name: 'Duronto Express',
    type: 'Duronto',
    departure: { time: '22:30', station: 'NDLS' },
    arrival: { time: '12:15', station: 'CSMT' },
    duration: '13h 45m',
    platform: '4',
    availability: {
      SL: { available: 28, price: 565 },
      '3A': { available: 15, price: 1485 },
      '2A': { available: 7, price: 2125 }
    }
  }
];

export const stations = [
  { code: 'NDLS', name: 'New Delhi' },
  { code: 'CSMT', name: 'Mumbai CST' },
  { code: 'HWH', name: 'Howrah' },
  { code: 'MAS', name: 'Chennai Central' },
  { code: 'SBC', name: 'Bangalore City' },
  { code: 'PUNE', name: 'Pune Junction' },
  { code: 'ADI', name: 'Ahmedabad' },
  { code: 'JP', name: 'Jaipur' }
];