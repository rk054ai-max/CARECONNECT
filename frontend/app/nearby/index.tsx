import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as Location from 'expo-location';
import { MaterialIcons } from '@expo/vector-icons';

/**
 * Improved Nearby Facilities Screen with Mock Data
 * Provides reliable, functional location-based service discovery
 */
export default function NearbyFacilitiesScreen() {
  const [activeTab, setActiveTab] = useState<'doctors' | 'nurses' | 'ambulances'>('doctors');
  const [searchQuery, setSearchQuery] = useState('');
  const [radius, setRadius] = useState(10);
  const [facilities, setFacilities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<any>(null);

  const tabs = ['doctors', 'nurses', 'ambulances'] as const;

  useEffect(() => {
    initializeLocation();
  }, []);

  useEffect(() => {
    if (location) {
      fetchNearbyFacilities();
    }
  }, [activeTab, radius, location]);

  const initializeLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Location permission denied');
        setLocation({ latitude: 28.6139, longitude: 77.2090 });
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(loc.coords);
    } catch (error) {
      console.error('Location error:', error);
      setLocation({ latitude: 28.6139, longitude: 77.2090 });
    } finally {
      setLoading(false);
    }
  };

  const fetchNearbyFacilities = async () => {
    setLoading(true);
    try {
      const facilities = getMockData();
      setFacilities(facilities);
    } catch (error) {
      console.error('Error fetching facilities:', error);
      setFacilities(getMockData());
    } finally {
      setLoading(false);
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getMockData = () => {
    const baseLat = location?.latitude || 28.6139;
    const baseLon = location?.longitude || 77.2090;

    if (activeTab === 'doctors') {
      return [
        {
          id: '1',
          name: 'Dr. Rajesh Kumar',
          specialization: 'General Physician',
          rating: 4.8,
          phone: '9876543210',
          experience: '15 years',
          latitude: baseLat + 0.01,
          longitude: baseLon + 0.01,
          isAvailable: true,
        },
        {
          id: '2',
          name: 'Dr. Priya Singh',
          specialization: 'Cardiologist',
          rating: 4.6,
          phone: '9876543211',
          experience: '12 years',
          latitude: baseLat + 0.02,
          longitude: baseLon - 0.01,
          isAvailable: true,
        },
        {
          id: '3',
          name: 'Dr. Amit Patel',
          specialization: 'Pediatrician',
          rating: 4.7,
          phone: '9876543212',
          experience: '10 years',
          latitude: baseLat - 0.01,
          longitude: baseLon + 0.02,
          isAvailable: false,
        },
        {
          id: '4',
          name: 'Dr. Neha Sharma',
          specialization: 'Dentist',
          rating: 4.9,
          phone: '9876543213',
          experience: '8 years',
          latitude: baseLat + 0.015,
          longitude: baseLon + 0.015,
          isAvailable: true,
        },
      ];
    } else if (activeTab === 'nurses') {
      return [
        {
          id: '1',
          name: 'Nurse Sarah Johnson',
          specialization: 'Home Care',
          rating: 4.9,
          phone: '9876543220',
          experience: '8 years',
          latitude: baseLat + 0.015,
          longitude: baseLon,
          isAvailable: true,
        },
        {
          id: '2',
          name: 'Nurse Maria Garcia',
          specialization: 'ICU Support',
          rating: 4.5,
          phone: '9876543221',
          experience: '10 years',
          latitude: baseLat - 0.015,
          longitude: baseLon - 0.01,
          isAvailable: true,
        },
        {
          id: '3',
          name: 'Nurse Lisa Chen',
          specialization: 'Elderly Care',
          rating: 4.8,
          phone: '9876543222',
          experience: '6 years',
          latitude: baseLat + 0.005,
          longitude: baseLon + 0.02,
          isAvailable: true,
        },
      ];
    } else {
      // Ambulances
      return [
        {
          id: '1',
          name: 'Emergency Ambulance - 101',
          specialization: 'Basic Life Support',
          rating: 4.9,
          phone: '1234567890',
          vehicleNumber: 'MH02AB1234',
          latitude: baseLat + 0.005,
          longitude: baseLon + 0.005,
          isAvailable: true,
        },
        {
          id: '2',
          name: 'Rapid Response - 102',
          specialization: 'Advanced Life Support',
          rating: 4.7,
          phone: '1234567891',
          vehicleNumber: 'MH02AB5678',
          latitude: baseLat - 0.01,
          longitude: baseLon,
          isAvailable: true,
        },
        {
          id: '3',
          name: 'City Medical - 103',
          specialization: 'Critical Care Transport',
          rating: 4.6,
          phone: '1234567892',
          vehicleNumber: 'MH02AB9999',
          latitude: baseLat + 0.02,
          longitude: baseLon + 0.01,
          isAvailable: false,
        },
      ];
    }
  };

  const getFilteredFacilities = () => {
    let filtered = facilities;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(f =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.specialization.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by radius
    if (location) {
      filtered = filtered.filter(f => {
        const dist = calculateDistance(
          location.latitude,
          location.longitude,
          f.latitude,
          f.longitude
        );
        return dist <= radius;
      });
    }

    // Sort by distance
    if (location) {
      filtered.sort((a, b) => {
        const distA = calculateDistance(location.latitude, location.longitude, a.latitude, a.longitude);
        const distB = calculateDistance(location.latitude, location.longitude, b.latitude, b.longitude);
        return distA - distB;
      });
    }

    return filtered;
  };

  const getIcon = () => {
    switch (activeTab) {
      case 'doctors':
        return '🏥';
      case 'nurses':
        return '⚕️';
      case 'ambulances':
        return '🚑';
      default:
        return '📍';
    }
  };

  const getColor = () => {
    switch (activeTab) {
      case 'doctors':
        return '#00aa00';
      case 'nurses':
        return '#ff8800';
      case 'ambulances':
        return '#cc0000';
      default:
        return '#0066cc';
    }
  };

  const handleCall = (facility: any) => {
    Alert.alert(
      'Contact',
      `${facility.name}\nPhone: ${facility.phone}`,
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Call Now',
          onPress: () => Alert.alert('Call', `Calling ${facility.phone}`),
        },
      ]
    );
  };

  const handleBooking = (facility: any) => {
    Alert.alert(
      'Booking',
      `Book appointment with ${facility.name}?\n\n${facility.specialization}`,
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Book Now',
          onPress: () => {
            Alert.alert('Success', 'Booking request submitted!');
          },
        },
      ]
    );
  };

  const filteredFacilities = getFilteredFacilities();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nearby Services</Text>
        {location && (
          <Text style={styles.headerSubtitle}>
            Lat: {location.latitude.toFixed(4)}, Lon: {location.longitude.toFixed(4)}
          </Text>
        )}
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search facilities..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Radius Slider */}
      <View style={styles.radiusContainer}>
        <Text style={styles.radiusLabel}>Search Radius: {radius} km</Text>
        <View style={styles.radiusButtons}>
          {[5, 10, 15, 20].map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.radiusButton, radius === r && styles.radiusButtonActive]}
              onPress={() => setRadius(r)}
            >
              <Text style={[styles.radiusButtonText, radius === r && styles.radiusButtonTextActive]}>
                {r}km
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Facilities List */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={getColor()} />
        </View>
      ) : filteredFacilities.length > 0 ? (
        <FlatList
          data={filteredFacilities}
          renderItem={({ item }) => (
            <View style={[styles.facilityCard, { borderLeftColor: getColor(), borderLeftWidth: 4 }]}>
              <View style={styles.facilityHeader}>
                <Text style={styles.icon}>{getIcon()}</Text>
                <View style={styles.facilityInfo}>
                  <Text style={styles.facilityName}>{item.name}</Text>
                  <Text style={styles.facilitySpec}>{item.specialization}</Text>
                </View>
              </View>

              <View style={styles.facilityDetails}>
                <View style={styles.detailRow}>
                  <MaterialIcons name="star" size={14} color="#ffc107" />
                  <Text style={styles.detailText}>{item.rating} • {item.experience}</Text>
                </View>

                {location && (
                  <View style={styles.detailRow}>
                    <MaterialIcons name="location-on" size={14} color={getColor()} />
                    <Text style={styles.detailText}>
                      {calculateDistance(
                        location.latitude,
                        location.longitude,
                        item.latitude,
                        item.longitude
                      ).toFixed(1)}{' '}
                      km away
                    </Text>
                  </View>
                )}

                <View style={styles.detailRow}>
                  <MaterialIcons name="phone" size={14} color="#666" />
                  <Text style={styles.detailText}>{item.phone}</Text>
                </View>
              </View>

              {item.isAvailable ? (
                <View style={styles.availableBadge}>
                  <Text style={styles.availableText}>✓ Available Now</Text>
                </View>
              ) : (
                <View style={styles.unavailableBadge}>
                  <Text style={styles.unavailableText}>Offline</Text>
                </View>
              )}

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.actionButton, { borderColor: getColor() }]}
                  onPress={() => handleCall(item)}
                >
                  <MaterialIcons name="call" size={18} color={getColor()} />
                  <Text style={[styles.actionButtonText, { color: getColor() }]}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButton, styles.actionButtonFilled, { backgroundColor: getColor() }]}
                  onPress={() => handleBooking(item)}
                >
                  <MaterialIcons name="event-available" size={18} color="#fff" />
                  <Text style={styles.actionButtonFilledText}>Book</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.centerContainer}>
          <MaterialIcons name="not-interested" size={48} color="#ccc" />
          <Text style={styles.emptyText}>No {activeTab} found</Text>
          <Text style={styles.emptySubText}>Try increasing the search radius</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginVertical: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#000',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#0066cc',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  tabTextActive: {
    color: '#fff',
  },
  radiusContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  radiusLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  radiusButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radiusButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  radiusButtonActive: {
    backgroundColor: '#0066cc',
    borderColor: '#0066cc',
  },
  radiusButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666',
  },
  radiusButtonTextActive: {
    color: '#fff',
  },
  listContainer: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  facilityCard: {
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
  facilityHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  icon: {
    fontSize: 36,
    marginRight: 12,
  },
  facilityInfo: {
    flex: 1,
  },
  facilityName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  facilitySpec: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  facilityDetails: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  availableBadge: {
    backgroundColor: '#e8f5e9',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  availableText: {
    fontSize: 12,
    color: '#00aa00',
    fontWeight: '600',
  },
  unavailableBadge: {
    backgroundColor: '#ffebee',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  unavailableText: {
    fontSize: 12,
    color: '#cc0000',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#0066cc',
  },
  actionButtonFilled: {
    borderWidth: 0,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  actionButtonFilledText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 12,
  },
  emptySubText: {
    fontSize: 13,
    color: '#bbb',
    marginTop: 4,
  },
});
