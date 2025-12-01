import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../../store/authStore";

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back 👋</Text>
            <Text style={styles.subtitle}>
              Manage your rental properties easily
            </Text>
          </View>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Dashboard Cards */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, styles.statCardPrimary]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>🏠</Text>
              </View>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Properties</Text>
            </View>

            <View style={[styles.statCard, styles.statCardSuccess]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>👥</Text>
              </View>
              <Text style={styles.statNumber}>08</Text>
              <Text style={styles.statLabel}>Tenants</Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={[styles.statCard, styles.statCardWarning]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>⏰</Text>
              </View>
              <Text style={styles.statNumber}>₹32K</Text>
              <Text style={styles.statLabel}>Rent Due</Text>
            </View>

            <View style={[styles.statCard, styles.statCardInfo]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>💰</Text>
              </View>
              <Text style={styles.statNumber}>₹1.2L</Text>
              <Text style={styles.statLabel}>Collected</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <TouchableOpacity
            style={styles.primaryActionButton}
            onPress={() => navigation.navigate("AddPropertyFlow")}
            activeOpacity={0.8}
          >
            <View style={styles.actionIconContainer}>
              <Text style={styles.actionIcon}>➕</Text>
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Add New Property</Text>
              <Text style={styles.actionSubtitle}>
                List a new rental property
              </Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryActionButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("AddTenant")}
          >
            <View style={styles.secondaryActionIconContainer}>
              <Text style={styles.actionIcon}>👤</Text>
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.secondaryActionTitle}>Add New Tenant</Text>
              <Text style={styles.secondaryActionSubtitle}>
                Register a new tenant
              </Text>
            </View>
            <Text style={styles.secondaryActionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryActionButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("PropertyList")}
          >
            <View style={styles.secondaryActionIconContainer}>
              <Text style={styles.actionIcon}>📋</Text>
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.secondaryActionTitle}>View All Properties</Text>
              <Text style={styles.secondaryActionSubtitle}>
                Manage your listings
              </Text>
            </View>
            <Text style={styles.secondaryActionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryActionButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("AllTenantsList")}
          >
            <View style={styles.secondaryActionIconContainer}>
              <Text style={styles.actionIcon}>👥</Text>
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.secondaryActionTitle}>View Tenants</Text>
              <Text style={styles.secondaryActionSubtitle}>
                See all your tenants
              </Text>
            </View>
            <Text style={styles.secondaryActionArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const PRIMARY = "#3B82F6";
const PRIMARY_DARK = "#2563EB";
const PRIMARY_LIGHT = "#DBEAFE";
const SUCCESS = "#10B981";
const SUCCESS_LIGHT = "#D1FAE5";
const WARNING = "#F59E0B";
const WARNING_LIGHT = "#FEF3C7";
const INFO = "#8B5CF6";
const INFO_LIGHT = "#EDE9FE";
const TEXT_PRIMARY = "#111827";
const TEXT_SECONDARY = "#6B7280";
const BORDER_COLOR = "#E5E7EB";
const BACKGROUND = "#F9FAFB";

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 30,
  },

  // Header Styles
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  greeting: {
    fontSize: 28,
    fontWeight: "800",
    color: TEXT_PRIMARY,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: TEXT_SECONDARY,
    fontWeight: "400",
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    backgroundColor: "#fff",
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT_SECONDARY,
  },

  // Stats Section
  statsSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: TEXT_PRIMARY,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  statCardPrimary: {
    backgroundColor: PRIMARY_LIGHT,
    borderColor: PRIMARY,
  },
  statCardSuccess: {
    backgroundColor: SUCCESS_LIGHT,
    borderColor: SUCCESS,
  },
  statCardWarning: {
    backgroundColor: WARNING_LIGHT,
    borderColor: WARNING,
  },
  statCardInfo: {
    backgroundColor: INFO_LIGHT,
    borderColor: INFO,
  },
  statIconContainer: {
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 28,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: "800",
    color: TEXT_PRIMARY,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: TEXT_SECONDARY,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // Actions Section
  actionsSection: {
    paddingHorizontal: 24,
  },
  primaryActionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: PRIMARY,
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: PRIMARY,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  secondaryActionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  secondaryActionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: PRIMARY_LIGHT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  actionIcon: {
    fontSize: 24,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  actionSubtitle: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "500",
  },
  secondaryActionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: TEXT_PRIMARY,
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  secondaryActionSubtitle: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    fontWeight: "500",
  },
  actionArrow: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
  },
  secondaryActionArrow: {
    fontSize: 24,
    color: PRIMARY,
    fontWeight: "700",
  },
});
