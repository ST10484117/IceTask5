import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, ImageBackground, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome5 } from "@expo/vector-icons";

export default function WeatherScreen() {
  const [unit, setUnit] = useState("°C");

  const weatherData = {
    city: "Cape Town",
    temperature: 22,
    condition: "Cloudy",
    description: "Overcast with light drizzle",
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    forecast: [
      { day: "Mon", temp: 20, condition: "cloud" },
      { day: "Tue", temp: 23, condition: "sun" },
      { day: "Wed", temp: 19, condition: "cloud-showers-heavy" },
      { day: "Thu", temp: 21, condition: "bolt" },
      { day: "Fri", temp: 25, condition: "sun" },
    ],
  };

  return (
    <ImageBackground
      source={{ uri: "https://i.ibb.co/ZT0XGmC/cloudy-bg.jpg" }} // background image
      style={styles.background}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.7)"]}
        style={styles.overlay}
      >
        {/* City + Date/Time */}
        <Text style={styles.city}>{weatherData.city}</Text>
        <Text style={styles.dateTime}>
          {weatherData.date} | {weatherData.time}
        </Text>

        {/* Current Temp + Icon */}
        <View style={styles.tempRow}>
          <Text style={styles.temperature}>
            {weatherData.temperature}
            {unit}
          </Text>
          <FontAwesome5
            name="cloud"
            size={50}
            color="#fff"
            style={styles.icon}
          />
        </View>

        {/* Weather Description */}
        <Text style={styles.description}>{weatherData.description}</Text>

        {/* Forecast */}
        <FlatList
          data={weatherData.forecast}
          horizontal
          keyExtractor={(item) => item.day}
          contentContainerStyle={styles.forecastList}
          renderItem={({ item }) => (
            <View style={styles.forecastCard}>
              <Text style={styles.forecastDay}>{item.day}</Text>
              <FontAwesome5 name={item.condition} size={28} color="#fff" />
              <Text style={styles.forecastTemp}>
                {item.temp}
                {unit}
              </Text>
            </View>
          )}
        />

        {/* Celsius/Fahrenheit Toggle */}
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setUnit(unit === "°C" ? "°F" : "°C")}
        >
          <Text style={styles.toggleText}>
            Toggle {unit === "°C" ? "°F" : "°C"}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  city: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  dateTime: {
    fontSize: 16,
    color: "#ddd",
    textAlign: "center",
    marginBottom: 20,
  },
  tempRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  temperature: {
    fontSize: 64,
    color: "#fff",
    fontWeight: "300",
  },
  icon: {
    marginLeft: 15,
  },
  description: {
    fontSize: 18,
    color: "#eee",
    textAlign: "center",
    marginBottom: 20,
    fontStyle: "italic",
  },
  forecastList: {
    marginTop: 20,
    justifyContent: "center",
  },
  forecastCard: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 8,
    alignItems: "center",
  },
  forecastDay: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 5,
  },
  forecastTemp: {
    fontSize: 18,
    color: "#fff",
    marginTop: 5,
  },
  toggleButton: {
    marginTop: 30,
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  toggleText: {
    color: "#fff",
    fontSize: 16,
  },
});
