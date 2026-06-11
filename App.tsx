import {
  Sora_400Regular,
  Sora_600SemiBold,
  Sora_700Bold,
  Sora_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/sora";
import { ThemeProvider } from "@shopify/restyle";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";
import type { Direction } from "./src/schedule";
import theme, {
  Box,
  Card,
  dotColor,
  SESSION_GRADIENT,
  SORA_FONTS,
  Text,
  urgencyColor,
  urgencyFor,
  useTheme,
} from "./src/theme";
import {
  formatClock,
  formatCountdown,
  isWithinServicePeriod,
  nextDepartures,
  serviceLabel,
  type Departure,
} from "./src/time";

const DESTINATION: Record<Direction, string> = {
  toLonsdale: "Lonsdale Quay",
  toWaterfront: "Waterfront",
};
const ORIGIN: Record<Direction, string> = {
  toLonsdale: "Waterfront",
  toWaterfront: "Lonsdale Quay",
};
const DIRECTIONS = Object.keys(DESTINATION) as Direction[];

/** Compact "time until" for the strip cells: "45s", "17m", "1h 04m". */
function shortUntil(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  if (total < 60) return `${total}s`;
  const m = Math.floor(total / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${String(m % 60).padStart(2, "0")}m`;
}

function Header({ now }: { now: Date }) {
  const { colors } = useTheme();
  return (
    <Box marginBottom="xxl">
      <Box flexDirection="row" alignItems="center" marginBottom="s">
        <View style={[styles.liveDot, { backgroundColor: colors.lime }]} />
        <Text variant="eyebrow">{serviceLabel(now).toUpperCase()}</Text>
      </Box>
      <Text variant="title">SeaBus Times</Text>
    </Box>
  );
}

/** Runna segmented control: a Surface-2 track with a sliding Indigo indicator.
 *  Switching fires a selection haptic. */
function SegmentedToggle({
  direction,
  onChange,
}: {
  direction: Direction;
  onChange: (d: Direction) => void;
}) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const inset = 4;
  const segWidth = width > 0 ? (width - inset * 2) / 2 : 0;
  const index = DIRECTIONS.indexOf(direction);
  const slide = useRef(new Animated.Value(index)).current;

  useEffect(() => {
    Animated.timing(slide, {
      toValue: index,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [index, slide]);

  const translateX = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [0, segWidth],
  });

  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={[styles.segTrack, { backgroundColor: colors.surface2 }]}
    >
      {segWidth > 0 && (
        <Animated.View
          style={[
            styles.segIndicator,
            {
              width: segWidth,
              backgroundColor: colors.indigo,
              transform: [{ translateX }],
            },
          ]}
        />
      )}
      {DIRECTIONS.map((dir) => {
        const active = dir === direction;
        return (
          <TouchableOpacity
            key={dir}
            style={styles.segItem}
            activeOpacity={0.8}
            onPress={() => {
              if (dir !== direction) {
                Haptics.selectionAsync();
                onChange(dir);
              }
            }}
          >
            <Text variant={active ? "toggleActive" : "toggle"}>
              {DESTINATION[dir]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** The focal block: an Indigo gradient session card showing the live countdown.
 *  Under 1 minute the number pulses (1.0 → 1.05) for last-second urgency. */
function SessionCard({
  direction,
  next,
}: {
  direction: Direction;
  next?: Departure;
}) {
  const { colors } = useTheme();
  const urgency = next ? urgencyFor(next.msUntil) : "normal";
  const numberColor = urgencyColor(urgency);

  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (urgency === "urgent") {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1.05,
            duration: 500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 1,
            duration: 500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => {
        loop.stop();
        pulse.setValue(1);
      };
    }
    pulse.setValue(1);
  }, [urgency, pulse]);

  return (
    <View style={[styles.sessionGlow, { shadowColor: colors.indigo }]}>
      <LinearGradient
        colors={SESSION_GRADIENT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.sessionCard}
      >
        <View style={[styles.limeCircle, { backgroundColor: "rgba(194,249,78,0.14)" }]} />

        <View style={[styles.pillTag, { backgroundColor: colors.lime }]}>
          <Text variant="pillTag">NEXT SAILING</Text>
        </View>
        <Text variant="sessionTitle" marginTop="m">
          to {DESTINATION[direction]}
        </Text>

        {next ? (
          <>
            <Animated.Text
              style={[
                styles.countdownText,
                { color: numberColor, transform: [{ scale: pulse }] },
              ]}
            >
              {formatCountdown(next.msUntil)}
            </Animated.Text>
            <Text variant="departsAt">
              departs {formatClock(next.at)} · from {ORIGIN[direction]}
            </Text>
          </>
        ) : (
          <Text variant="noService" marginTop="xl" marginBottom="s">
            No more sailings today
          </Text>
        )}
      </LinearGradient>
    </View>
  );
}

function SailingsStrip({ sailings }: { sailings: Departure[] }) {
  const { colors } = useTheme();
  if (!sailings.length) {
    return (
      <Text variant="cellMeta" marginLeft="xs">
        Nothing more scheduled.
      </Text>
    );
  }
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.stripContent}
    >
      {sailings.map((d) => {
        const u = urgencyFor(d.msUntil);
        const clock = formatClock(d.at); // "12:01 PM"
        const [hm, period] = clock.split(" ");
        return (
          <View
            key={d.at.getTime()}
            style={[
              styles.cell,
              { backgroundColor: colors.surface1, borderColor: colors.divider },
            ]}
          >
            <Text variant="cellMeta">in {shortUntil(d.msUntil)}</Text>
            <Text variant="cellTime">{hm}</Text>
            <View style={styles.cellFooter}>
              <View style={[styles.cellDot, { backgroundColor: dotColor(u) }]} />
              <Text variant="cellMeta">{period}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

function Screen() {
  const [direction, setDirection] = useState<Direction>("toLonsdale");
  const [now, setNow] = useState(() => new Date());

  // Tick every second to drive the live countdown.
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const departures = useMemo(
    () => nextDepartures(direction, now, 8),
    [direction, now]
  );
  const next = departures[0];
  const following = departures.slice(1);
  const inService = isWithinServicePeriod(now);

  return (
    <Box flex={1} backgroundColor="canvas">
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
        <Box flex={1} paddingHorizontal="xl" paddingTop="m">
          <Header now={now} />
          <SegmentedToggle direction={direction} onChange={setDirection} />
          <Box marginTop="xxl">
            <SessionCard direction={direction} next={next} />
          </Box>

          <Box marginTop="huge" flex={1}>
            <Text variant="sectionHeader" marginBottom="m" marginLeft="xs">
              LATER SAILINGS
            </Text>
            <SailingsStrip sailings={following} />
          </Box>

          <Text variant="footer" textAlign="center" paddingVertical="m">
            {inService
              ? "TransLink schedule · incl. holiday & FIFA 2026 service"
              : "Schedule outside current service period"}
          </Text>
        </Box>
      </SafeAreaView>
    </Box>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
    Sora_800ExtraBold,
  });

  if (!fontsLoaded) {
    return <View style={styles.splash} />;
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <Screen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: "#0E0E16" },

  liveDot: { width: 7, height: 7, borderRadius: 999, marginRight: 8 },

  // Segmented control
  segTrack: {
    flexDirection: "row",
    borderRadius: 999,
    padding: 4,
    position: "relative",
    overflow: "hidden",
  },
  segIndicator: {
    position: "absolute",
    top: 4,
    left: 4,
    bottom: 4,
    borderRadius: 999,
  },
  segItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 11,
  },

  // Session card
  sessionGlow: {
    borderRadius: 22,
    shadowOpacity: 0.3,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  sessionCard: {
    borderRadius: 22,
    paddingVertical: 22,
    paddingHorizontal: 22,
    overflow: "hidden",
  },
  limeCircle: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    bottom: -70,
    right: -50,
  },
  pillTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  countdownText: {
    fontFamily: SORA_FONTS.extrabold,
    fontSize: 72,
    letterSpacing: -1,
    marginTop: 6,
    marginBottom: 2,
    fontVariant: ["tabular-nums"],
  },

  // Sailings strip
  stripContent: { paddingRight: 18, gap: 10 },
  cell: {
    width: 86,
    height: 116,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  cellFooter: { flexDirection: "row", alignItems: "center" },
  cellDot: { width: 7, height: 7, borderRadius: 999, marginRight: 6 },
});
