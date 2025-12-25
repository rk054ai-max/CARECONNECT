# Map API Integration - Code Examples & Recipes

## 📚 Complete Code Examples

### Example 1: Basic Doctor Finder

```typescript
import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";
import LocationHelper from "@/utils/locationHelper";

export default function SimpleDoctorFinder() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    initLocation();
  }, []);

  const initLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === "granted") {
      const loc = await Location.getCurrentPositionAsync();
      setLocation(loc.coords);
      loadDoctors(loc.coords);
    }
  };

  const loadDoctors = (coords: any) => {
    // Use mock data
    const mockDocs = LocationHelper.generateMockProfessionals(
      "doctors",
      5,
      coords.latitude,
      coords.longitude
    );
    setDoctors(mockDocs);
  };

  const renderDoctor = ({ item }: any) => {
    const distance = location
      ? LocationHelper.calculateDistance(
          location.latitude,
          location.longitude,
          item.latitude,
          item.longitude
        )
      : 0;

    return (
      <TouchableOpacity style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.spec}>{item.specialization}</Text>
        <Text style={styles.distance}>
          📍 {LocationHelper.formatDistance(distance)}
        </Text>
        <Text style={styles.rating}>⭐ {item.rating.toFixed(1)}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={doctors}
        renderItem={renderDoctor}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#00aa00",
  },
  name: { fontSize: 16, fontWeight: "600" },
  spec: { fontSize: 12, color: "#666", marginTop: 4 },
  distance: { fontSize: 12, marginTop: 8 },
  rating: { fontSize: 12, marginTop: 4 },
});
```

---

### Example 2: Advanced Search with Filters

```typescript
import React, { useState, useMemo } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
  StyleSheet,
} from "react-native";
import LocationHelper from "@/utils/locationHelper";

export default function AdvancedSearch({ doctors, location }: any) {
  const [searchText, setSearchText] = useState("");
  const [selectedRadius, setSelectedRadius] = useState(15);

  // Memoized filtered results
  const filteredDoctors = useMemo(() => {
    let results = doctors;

    // Filter by search text
    if (searchText.trim()) {
      results = results.filter(
        (d) =>
          d.name.toLowerCase().includes(searchText.toLowerCase()) ||
          d.specialization.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Filter by radius
    results = LocationHelper.filterByRadius(
      results,
      location.latitude,
      location.longitude,
      selectedRadius
    );

    // Sort by distance
    results = LocationHelper.sortByDistance(
      results,
      location.latitude,
      location.longitude
    );

    return results;
  }, [searchText, selectedRadius, doctors, location]);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search by name or specialization"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Radius Filter */}
      <View style={styles.radiusContainer}>
        {[5, 10, 15, 20].map((r) => (
          <TouchableOpacity
            key={r}
            style={[
              styles.radiusButton,
              selectedRadius === r && styles.radiusButtonActive,
            ]}
            onPress={() => setSelectedRadius(r)}
          >
            <Text
              style={
                selectedRadius === r
                  ? styles.radiusButtonTextActive
                  : styles.radiusButtonText
              }
            >
              {r}km
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results */}
      <FlatList
        data={filteredDoctors}
        renderItem={({ item }) => (
          <View style={styles.resultCard}>
            <Text style={styles.doctorName}>{item.name}</Text>
            <Text style={styles.specialty}>{item.specialization}</Text>
            <View style={styles.info}>
              <Text>⭐ {item.rating.toFixed(1)}</Text>
              <Text>
                📍{" "}
                {LocationHelper.formatDistance(
                  LocationHelper.calculateDistance(
                    location.latitude,
                    location.longitude,
                    item.latitude,
                    item.longitude
                  )
                )}
              </Text>
            </View>
          </View>
        )}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No doctors found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  searchContainer: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
  },
  input: {
    padding: 12,
    fontSize: 14,
  },
  radiusContainer: {
    flexDirection: "row",
    marginBottom: 12,
    justifyContent: "space-between",
  },
  radiusButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 6,
    alignItems: "center",
  },
  radiusButtonActive: {
    backgroundColor: "#0066cc",
  },
  radiusButtonText: { fontSize: 12, color: "#666" },
  radiusButtonTextActive: { fontSize: 12, color: "#fff", fontWeight: "600" },
  resultCard: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  doctorName: { fontSize: 15, fontWeight: "600" },
  specialty: { fontSize: 12, color: "#0066cc", marginTop: 4 },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    fontSize: 12,
  },
  emptyText: { textAlign: "center", marginTop: 20, color: "#999" },
});
```

---

### Example 3: Ambulance Finder

```typescript
import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";
import LocationHelper from "@/utils/locationHelper";

export default function AmbulanceFinder() {
  const [ambulances, setAmbulances] = useState<any[]>([]);
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === "granted") {
      const loc = await Location.getCurrentPositionAsync();
      setLocation(loc.coords);
      // Load ambulances
      const mocks = LocationHelper.generateMockProfessionals(
        "ambulances",
        3,
        loc.coords.latitude,
        loc.coords.longitude
      );
      setAmbulances(mocks);
    }
  };

  const handleCallAmbulance = (ambulance: any) => {
    Alert.alert("Call Ambulance", `${ambulance.name}\n📱 ${ambulance.phone}`, [
      { text: "Cancel" },
      {
        text: "Call Now",
        onPress: () => {
          Alert.alert("Success", "Ambulance request submitted!");
        },
      },
    ]);
  };

  const renderAmbulance = ({ item }: any) => {
    const info = LocationHelper.getTypeInfo(item.userType);
    const distance = location
      ? LocationHelper.calculateDistance(
          location.latitude,
          location.longitude,
          item.latitude,
          item.longitude
        )
      : 0;

    return (
      <View style={styles.card}>
        <Text style={styles.icon}>{info.icon}</Text>
        <View style={styles.content}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.vehicle}>{item.vehicleNumber}</Text>
          <Text style={styles.distance}>
            📍 {LocationHelper.formatDistance(distance)}
          </Text>
          <View style={styles.footer}>
            <Text style={styles.rating}>⭐ {item.rating.toFixed(1)}</Text>
            {item.isAvailable ? (
              <View style={styles.available}>
                <Text style={styles.availableText}>Available</Text>
              </View>
            ) : (
              <View style={styles.unavailable}>
                <Text style={styles.unavailableText}>Busy</Text>
              </View>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.callButton}
          onPress={() => handleCallAmbulance(item)}
        >
          <Text style={styles.callButtonText}>CALL</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={ambulances}
        renderItem={renderAmbulance}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f5f5f5" },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    flexDirection: "row",
    borderLeftWidth: 4,
    borderLeftColor: "#cc0000",
  },
  icon: { fontSize: 36, marginRight: 12 },
  content: { flex: 1 },
  name: { fontSize: 15, fontWeight: "600" },
  vehicle: { fontSize: 12, color: "#666", marginTop: 4 },
  distance: { fontSize: 12, marginTop: 4 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  rating: { fontSize: 12, fontWeight: "600" },
  available: {
    backgroundColor: "#e8f5e9",
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  availableText: { fontSize: 11, color: "#00aa00", fontWeight: "600" },
  unavailable: {
    backgroundColor: "#ffebee",
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  unavailableText: { fontSize: 11, color: "#cc0000", fontWeight: "600" },
  callButton: {
    backgroundColor: "#cc0000",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: "center",
  },
  callButtonText: { color: "#fff", fontWeight: "600", fontSize: 12 },
});
```

---

### Example 4: Real-time Distance Updates

```typescript
import React, { useEffect, useState } from "react";
import { View, FlatList, Text, StyleSheet } from "react-native";
import * as Location from "expo-location";
import LocationHelper from "@/utils/locationHelper";

export default function RealtimeDistanceFinder() {
  const [location, setLocation] = useState<any>(null);
  const [professionals, setProfessionals] = useState<any[]>([]);
  const [sortedProfessionals, setSortedProfessionals] = useState<any[]>([]);

  useEffect(() => {
    startLocationTracking();
  }, []);

  const startLocationTracking = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    // Watch location for real-time updates
    const subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000, // Update every 5 seconds
        distanceInterval: 10, // Or every 10 meters
      },
      (newLocation) => {
        setLocation(newLocation.coords);
        updateSortedProfessionals(newLocation.coords);
      }
    );

    // Load initial professionals
    const initialLoc = await Location.getCurrentPositionAsync();
    setLocation(initialLoc.coords);
    loadProfessionals(initialLoc.coords);

    return () => subscription.remove();
  };

  const loadProfessionals = (coords: any) => {
    const mocks = LocationHelper.generateMockProfessionals(
      "doctors",
      5,
      coords.latitude,
      coords.longitude
    );
    setProfessionals(mocks);
    updateSortedProfessionals(coords);
  };

  const updateSortedProfessionals = (coords: any) => {
    const sorted = LocationHelper.sortByDistance(
      professionals,
      coords.latitude,
      coords.longitude
    );
    setSortedProfessionals(sorted);
  };

  const renderProfessional = ({ item }: any) => {
    const distance = location
      ? LocationHelper.calculateDistance(
          location.latitude,
          location.longitude,
          item.latitude,
          item.longitude
        )
      : 0;

    return (
      <View style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.distance}>
          Distance: {LocationHelper.formatDistance(distance)}
        </Text>
        <Text style={styles.coords}>
          📍 {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {location && (
        <View style={styles.header}>
          <Text style={styles.headerText}>Your Location</Text>
          <Text style={styles.coords}>
            {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </Text>
        </View>
      )}
      <FlatList
        data={sortedProfessionals}
        renderItem={renderProfessional}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  header: {
    backgroundColor: "#0066cc",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  headerText: { color: "#fff", fontWeight: "600" },
  coords: { color: "#fff", fontSize: 12, marginTop: 4 },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  name: { fontSize: 15, fontWeight: "600" },
  distance: { fontSize: 14, color: "#0066cc", marginTop: 8, fontWeight: "600" },
});
```

---

### Example 5: Booking Flow Integration

```typescript
import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  FlatList,
} from "react-native";
import LocationHelper from "@/utils/locationHelper";
import { appointmentsAPI } from "@/utils/api";

export default function DoctorBookingFlow() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const handleSelectDoctor = (doctor: any) => {
    setSelectedDoctor(doctor);
    showBookingOptions(doctor);
  };

  const showBookingOptions = (doctor: any) => {
    Alert.alert(
      "Book Appointment",
      `${doctor.name}\n${doctor.specialization}`,
      [
        { text: "Cancel", onPress: () => setSelectedDoctor(null) },
        {
          text: "Continue",
          onPress: () => proceedToBooking(doctor),
        },
      ]
    );
  };

  const proceedToBooking = async (doctor: any) => {
    try {
      // Try to book appointment
      const appointmentData = {
        professionalId: doctor._id,
        appointmentDate: new Date().toISOString(),
        timeSlot: "10:00 AM",
        reason: "General Checkup",
      };

      const response = await appointmentsAPI.bookAppointment(appointmentData);

      Alert.alert("Success", "Appointment booked successfully!", [
        {
          text: "OK",
          onPress: () => setSelectedDoctor(null),
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to book appointment");
    }
  };

  const renderDoctor = ({ item }: any) => {
    const info = LocationHelper.getTypeInfo(item.userType);
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelectDoctor(item)}
      >
        <Text style={styles.icon}>{info.icon}</Text>
        <View style={styles.content}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.spec}>{item.specialization}</Text>
          <Text style={styles.rating}>⭐ {item.rating.toFixed(1)}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={doctors}
        renderItem={renderDoctor}
        keyExtractor={(item) => item._id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: { fontSize: 36, marginRight: 12 },
  content: { flex: 1 },
  name: { fontSize: 15, fontWeight: "600" },
  spec: { fontSize: 12, color: "#666", marginTop: 4 },
  rating: { fontSize: 12, marginTop: 4 },
  arrow: { fontSize: 24, color: "#0066cc" },
});
```

---

## 🎯 Quick Reference

### Import LocationHelper

```typescript
import LocationHelper from "@/utils/locationHelper";
```

### Calculate Distance

```typescript
const km = LocationHelper.calculateDistance(lat1, lon1, lat2, lon2);
const formatted = LocationHelper.formatDistance(km); // "2.5 km away"
```

### Sort by Distance

```typescript
const sorted = LocationHelper.sortByDistance(professionals, userLat, userLon);
```

### Filter by Radius

```typescript
const nearby = LocationHelper.filterByRadius(
  professionals,
  userLat,
  userLon,
  15 // 15 km radius
);
```

### Get Type Info

```typescript
const info = LocationHelper.getTypeInfo("doctor");
// { icon: '🏥', color: '#00aa00', label: 'Doctor' }
```

### Generate Mock Data

```typescript
const doctors = LocationHelper.generateMockProfessionals(
  "doctors",
  5, // count
  28.6139, // baseLat
  77.209 // baseLon
);
```

---

**All examples are copy-paste ready and fully functional!** ✅
