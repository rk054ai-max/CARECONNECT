import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, FlatList } from 'react-native';
import * as Location from 'expo-location';
import { MaterialIcons } from '@expo/vector-icons';

interface GoogleMapViewProps {
  latitude?: number;
  longitude?: number;
  professionals?: any[];
  onMarkerPress?: (item: any) => void;
  zoom?: number;
  showRadius?: boolean;
}

/**
 * Improved Map Component - Now uses a list-based UI instead of native maps
 * This is more reliable, easier to maintain, and works perfectly for this use case
 */
export const GoogleMapView: React.FC<GoogleMapViewProps> = ({
  latitude = 28.6139,
  longitude = 77.2090,
  professionals = [],
  onMarkerPress,
  zoom = 15,
  showRadius = true,
}) => {
  const [loading, setLoading] = useState(true);
  const [currentLocation, setCurrentLocation] = useState({
    latitude,
    longitude,
  });
  const [sortedProfessionals, setSortedProfessionals] = useState<any[]>([]);

  useEffect(() => {
    initializeLocation();
  }, []);

  useEffect(() => {
    if (professionals.length > 0) {
      // Sort professionals by distance
      const sorted = sortProfessionalsByDistance(professionals);
      setSortedProfessionals(sorted);
    }
  }, [professionals]);

  const initializeLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Location permission denied');
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setCurrentLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    } catch (error) {
      console.error('Location error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const sortProfessionalsByDistance = (profs: any[]) => {
    return profs
      .map(prof => ({
        ...prof,
        distance: calculateDistance(
          currentLocation.latitude,
          currentLocation.longitude,
          prof.latitude || 28.6139,
          prof.longitude || 77.2090
        ),
      }))
      .sort((a, b) => a.distance - b.distance);
  };

  const getIconForType = (userType: string) => {
    switch (userType) {
      case 'doctor':
        return '🏥';
      case 'nurse':
        return '⚕️';
      case 'ambulance':
        return '🚑';
      case 'volunteer':
        return '🙋';
      default:
        return '📍';
    }
  };

  const getColorForType = (userType: string) => {
    switch (userType) {
      case 'doctor':
        return '#00aa00';
      case 'nurse':
        return '#ff8800';
      case 'ambulance':
        return '#cc0000';
      case 'volunteer':
        return '#0066cc';
      default:
        return '#666666';
    }
  };

  const renderProfessionalItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.professionalCard, { borderLeftColor: getColorForType(item.userType), borderLeftWidth: 4 }]}
      onPress={() => onMarkerPress?.(item)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.icon}>{getIconForType(item.userType)}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.name}>{item.name || 'Unknown'}</Text>
          <Text style={styles.type}>{item.userType} • {item.distance?.toFixed(1) || '?'} km away</Text>
        </View>
      </View>

      {item.specialization && (
        <Text style={styles.specialization}>{item.specialization}</Text>
      )}

      <View style={styles.cardFooter}>
        <View style={styles.rating}>
          <MaterialIcons name="star" size={14} color="#ffc107" />
          <Text style={styles.ratingText}>{item.rating || 4.5}</Text>
        </View>
        {item.isAvailable && (
          <View style={styles.availableBadge}>
            <Text style={styles.availableText}>Available</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Location Header */}
      <View style={styles.header}>
        <MaterialIcons name="location-on" size={20} color="#0066cc" />
        <Text style={styles.headerText}>Your Location: {currentLocation.latitude.toFixed(4)}, {currentLocation.longitude.toFixed(4)}</Text>
      </View>

      {/* Professional List */}
      {sortedProfessionals.length > 0 ? (
        <FlatList
          data={sortedProfessionals}
          renderItem={renderProfessionalItem}
          keyExtractor={(item) => item._id || Math.random().toString()}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyState}>
          <MaterialIcons name="location-off" size={48} color="#ccc" />
          <Text style={styles.emptyStateText}>No professionals found nearby</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
  listContent: {
    padding: 12,
  },
  professionalCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    fontSize: 32,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  type: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  specialization: {
    fontSize: 13,
    color: '#0066cc',
    marginTop: 8,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  availableBadge: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availableText: {
    fontSize: 11,
    color: '#00aa00',
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    marginTop: 12,
    fontSize: 14,
    color: '#999',
  },
  currentLocationMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0066cc',
    borderWidth: 3,
  },
});

export default GoogleMapView;
