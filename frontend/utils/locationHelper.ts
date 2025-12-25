/**
 * Geolocation Helper Utilities
 * Provides consistent, reliable geolocation calculations throughout the app
 */

export const LocationHelper = {
  /**
   * Calculate distance between two coordinates using Haversine formula
   * @param lat1 - Latitude of point 1
   * @param lon1 - Longitude of point 1
   * @param lat2 - Latitude of point 2
   * @param lon2 - Longitude of point 2
   * @returns Distance in kilometers
   */
  calculateDistance: (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  },

  /**
   * Sort professionals by distance from a point
   */
  sortByDistance: (
    professionals: any[],
    userLat: number,
    userLon: number
  ): any[] => {
    return professionals
      .map(prof => ({
        ...prof,
        distance: LocationHelper.calculateDistance(
          userLat,
          userLon,
          prof.latitude || 28.6139,
          prof.longitude || 77.2090
        ),
      }))
      .sort((a, b) => a.distance - b.distance);
  },

  /**
   * Filter professionals within radius
   */
  filterByRadius: (
    professionals: any[],
    userLat: number,
    userLon: number,
    radiusKm: number
  ): any[] => {
    return professionals.filter(prof => {
      const distance = LocationHelper.calculateDistance(
        userLat,
        userLon,
        prof.latitude || 28.6139,
        prof.longitude || 77.2090
      );
      return distance <= radiusKm;
    });
  },

  /**
   * Get type icon and color
   */
  getTypeInfo: (userType: string) => {
    const info: { [key: string]: { icon: string; color: string; label: string } } = {
      doctor: {
        icon: '🏥',
        color: '#00aa00',
        label: 'Doctor',
      },
      nurse: {
        icon: '⚕️',
        color: '#ff8800',
        label: 'Nurse',
      },
      ambulance: {
        icon: '🚑',
        color: '#cc0000',
        label: 'Ambulance',
      },
      volunteer: {
        icon: '🙋',
        color: '#0066cc',
        label: 'Volunteer',
      },
      user: {
        icon: '👤',
        color: '#0066cc',
        label: 'User',
      },
    };
    return info[userType] || { icon: '📍', color: '#666666', label: 'Unknown' };
  },

  /**
   * Format distance for display
   */
  formatDistance: (distanceKm: number): string => {
    if (distanceKm < 1) {
      return `${Math.round(distanceKm * 1000)}m away`;
    }
    return `${distanceKm.toFixed(1)}km away`;
  },

  /**
   * Generate mock professionals for testing
   */
  generateMockProfessionals: (type: string, count: number = 3, baseLat: number = 28.6139, baseLon: number = 77.2090) => {
    const mockData: { [key: string]: (i: number) => any } = {
      doctors: (i) => ({
        _id: `doctor_${i}`,
        name: [`Dr. Rajesh Kumar`, `Dr. Priya Singh`, `Dr. Amit Patel`, `Dr. Neha Sharma`][i % 4],
        userType: 'doctor',
        specialization: [`General Physician`, `Cardiologist`, `Pediatrician`, `Dentist`][i % 4],
        phone: `988654321${i}`,
        experience: [15, 12, 10, 8][i % 4],
        latitude: baseLat + (Math.random() - 0.5) * 0.04,
        longitude: baseLon + (Math.random() - 0.5) * 0.04,
        isAvailable: Math.random() > 0.2,
        rating: 4.5 + Math.random() * 0.4,
      }),
      nurses: (i) => ({
        _id: `nurse_${i}`,
        name: [`Nurse Sarah Johnson`, `Nurse Maria Garcia`, `Nurse Lisa Chen`][i % 3],
        userType: 'nurse',
        specialization: [`Home Care`, `ICU Support`, `Elderly Care`][i % 3],
        phone: `988654322${i}`,
        experience: [8, 10, 6][i % 3],
        latitude: baseLat + (Math.random() - 0.5) * 0.04,
        longitude: baseLon + (Math.random() - 0.5) * 0.04,
        isAvailable: Math.random() > 0.1,
        rating: 4.5 + Math.random() * 0.4,
      }),
      ambulances: (i) => ({
        _id: `ambulance_${i}`,
        name: [`Emergency Ambulance - ${101 + i}`, `Rapid Response - ${102 + i}`, `City Medical - ${103 + i}`][i % 3],
        userType: 'ambulance',
        vehicleNumber: [`MH02AB1234`, `MH02AB5678`, `MH02AB9999`][i % 3],
        phone: `123456789${i}`,
        latitude: baseLat + (Math.random() - 0.5) * 0.04,
        longitude: baseLon + (Math.random() - 0.5) * 0.04,
        isAvailable: Math.random() > 0.15,
        rating: 4.6 + Math.random() * 0.3,
      }),
    };

    const generator = mockData[type === 'doctors' ? 'doctors' : type === 'nurses' ? 'nurses' : 'ambulances'];
    return Array.from({ length: count }, (_, i) => generator?.(i) || {});
  },
};

export default LocationHelper;
