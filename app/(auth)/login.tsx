import { View, Text, Pressable, Image, StatusBar } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar barStyle="light-content" />
      
      {/* Logo Section */}
      <View style={{ 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center",
        paddingHorizontal: 40
      }}>
        {/* Logo Icon */}
        <View style={{
          width: 80,
          height: 80,
          backgroundColor: "#3B82F6",
          borderRadius: 20,
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 24,
          transform: [{ rotate: "45deg" }]
        }}>
          <Ionicons name="seed-outline" size={40} color="#FFFFFF" style={{ transform: [{ rotate: "-45deg" }] }} />
        </View>
        
        {/* CodeSeed Title */}
        <Text style={{
          fontSize: 48,
          fontWeight: "900",
          color: "#FFFFFF",
          letterSpacing: -1,
          marginBottom: 8
        }}>
          CodeSeed
        </Text>
        
        {/* Welcome Text */}
        <Text style={{
          fontSize: 20,
          fontWeight: "400",
          color: "#9CA3AF",
          marginBottom: 40,
          textAlign: "center"
        }}>
          Welcome to{"\n"}Build job-ready skills with real projects
        </Text>
        
        {/* Features */}
        <View style={{ marginBottom: 40 }}>
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
            <View style={{ width: 8, height: 8, backgroundColor: "#3B82F6", borderRadius: 4, marginRight: 12 }} />
            <Text style={{ fontSize: 16, color: "#FFFFFF", fontWeight: "500" }}>
              Project-based learning
            </Text>
          </View>
          
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
            <View style={{ width: 8, height: 8, backgroundColor: "#3B82F6", borderRadius: 4, marginRight: 12 }} />
            <Text style={{ fontSize: 16, color: "#FFFFFF", fontWeight: "500" }}>
              Industry mentor support
            </Text>
          </View>
          
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 8, height: 8, backgroundColor: "#3B82F6", borderRadius: 4, marginRight: 12 }} />
            <Text style={{ fontSize: 16, color: "#FFFFFF", fontWeight: "500" }}>
              Interview-ready skills
            </Text>
          </View>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={{ 
        backgroundColor: "#111827", 
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 32
      }}>
        {/* Google Sign In Button */}
        <Pressable
          style={({ pressed }) => ({
            backgroundColor: "#FFFFFF",
            borderRadius: 12,
            paddingVertical: 18,
            paddingHorizontal: 24,
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 24,
            opacity: pressed ? 0.9 : 1,
            transform: pressed ? [{ scale: 0.99 }] : []
          })}
        >
          <Ionicons name="logo-google" size={24} color="#DB4437" />
          <Text style={{ 
            marginLeft: 12, 
            fontSize: 16, 
            fontWeight: "600",
            color: "#1F2937"
          }}>
            Sign in with Google
          </Text>
        </Pressable>

        {/* Terms & Privacy */}
        <Text style={{ 
          fontSize: 14, 
          color: "#9CA3AF", 
          textAlign: "center",
          lineHeight: 20,
          marginBottom: 32
        }}>
          By signing in, you agree to CodeSeed's{" "}
          <Text style={{ color: "#3B82F6", fontWeight: "500" }}>Terms of Service</Text>{" "}
          and{" "}
          <Text style={{ color: "#3B82F6", fontWeight: "500" }}>Privacy Policy</Text>.
        </Text>

        {/* Divider */}
        <View style={{ 
          height: 1, 
          backgroundColor: "#374151", 
          marginBottom: 24 
        }} />

        {/* Help Links */}
        <View style={{ 
          flexDirection: "row", 
          justifyContent: "space-between",
          marginBottom: 40
        }}>
          <Pressable>
            <Text style={{ 
              fontSize: 14, 
              color: "#9CA3AF", 
              fontWeight: "500" 
            }}>
              Need help?
            </Text>
          </Pressable>
          
          <Pressable>
            <Text style={{ 
              fontSize: 14, 
              color: "#3B82F6", 
              fontWeight: "500" 
            }}>
              Use a different account
            </Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View style={{ alignItems: "center" }}>
          <Text style={{ 
            fontSize: 14, 
            color: "#6B7280",
            fontWeight: "500"
          }}>
            Made with 💸
          </Text>
        </View>
      </View>
    </View>
  );
}