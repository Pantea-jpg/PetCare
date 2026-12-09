// پس‌زمینه‌ی تزئینی: ردپای پنجه‌ی گربه که آروم از پشت صفحه رد می‌شه 🐾
// (بخش Styling — AI مجاز. فقط برای ظاهره و هیچ داده یا منطقی از اپ نداره.)
//
// چطور کار می‌کنه:
// هر «مسیر» چند تا پنجه داره که پشت سر هم، یکی چپ یکی راست، ظاهر و بعد محو می‌شن؛
// مثل اینکه یه گربه داره راه می‌ره. Animated.loop باعث می‌شه بی‌نهایت تکرار بشه.
import { useEffect, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

type Trail = {
  startX: number; // نقطه‌ی شروع، به نسبت عرض صفحه (0 تا 1)
  startY: number; // نقطه‌ی شروع، به نسبت ارتفاع صفحه (0 تا 1)
  angle: number; // جهت راه رفتن، به درجه (0 = به راست، 90 = به پایین)
  steps: number; // تعداد پنجه‌ها
  startDelay: number; // چند میلی‌ثانیه بعد از شروع، این مسیر راه بیفته
  color: string;
  size: number;
};

const TRAILS: Trail[] = [
  { startX: -0.05, startY: 0.78, angle: -32, steps: 9, startDelay: 0, color: colors.lilac, size: 26 },
  { startX: 1.02, startY: 0.12, angle: 148, steps: 8, startDelay: 2600, color: colors.blush, size: 22 },
  { startX: 0.1, startY: -0.03, angle: 62, steps: 7, startDelay: 5200, color: colors.lilacSoft, size: 20 },
];

const STEP_LENGTH = 52; // فاصله‌ی هر قدم
const SIDE_OFFSET = 13; // فاصله‌ی پنجه‌ی چپ و راست از وسط مسیر
const STEP_DELAY = 380; // فاصله‌ی زمانی بین قدم‌ها
const FADE_IN = 260;
const HOLD = STEP_DELAY * 3;
const FADE_OUT = 900;
const PAUSE = 4200; // استراحت قبل از تکرار
const USE_NATIVE = Platform.OS !== "web"; // انیمیشن روی thread نیتیو اجرا بشه (روان‌تر)

export default function PawBackground() {
  const { width, height } = useWindowDimensions();

  return (
    // pointerEvents="none": پنجه‌ها هیچ لمسی رو نمی‌گیرن و فرم زیرشون کار می‌کنه
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[styles.blob, styles.blobTop]} />
      <View style={[styles.blob, styles.blobBottom]} />
      {TRAILS.map((trail, index) => (
        <PawTrail key={index} trail={trail} width={width} height={height} />
      ))}
    </View>
  );
}

function PawTrail({ trail, width, height }: { trail: Trail; width: number; height: number }) {
  // برای هر پنجه یه مقدار انیمیشن (0 = نامرئی، 1 = کامل) — useRef تا با هر رندر از نو ساخته نشه
  const values = useRef(
    Array.from({ length: trail.steps }, () => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    // طول یک دور کامل، برای همه‌ی پنجه‌ها یکسان، تا با هم هماهنگ بمونن
    const cycle = trail.steps * STEP_DELAY + FADE_IN + HOLD + FADE_OUT + PAUSE;

    const animations = values.map((value, i) =>
      Animated.sequence([
        Animated.delay(trail.startDelay),
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * STEP_DELAY),
            Animated.timing(value, {
              toValue: 1,
              duration: FADE_IN,
              easing: Easing.out(Easing.back(2)),
              useNativeDriver: USE_NATIVE,
            }),
            Animated.delay(HOLD),
            Animated.timing(value, {
              toValue: 0,
              duration: FADE_OUT,
              easing: Easing.in(Easing.quad),
              useNativeDriver: USE_NATIVE,
            }),
            Animated.delay(cycle - i * STEP_DELAY - FADE_IN - HOLD - FADE_OUT),
          ]),
        ),
      ]),
    );

    const all = Animated.parallel(animations);
    all.start();
    return () => all.stop(); // وقتی صفحه بسته شد، انیمیشن رو متوقف کن
  }, [values, trail.startDelay, trail.steps]);

  const rad = (trail.angle * Math.PI) / 180;
  const x0 = trail.startX * width;
  const y0 = trail.startY * height;

  return (
    <>
      {values.map((value, i) => {
        const side = i % 2 === 0 ? -1 : 1; // یکی چپ، یکی راست
        const x = x0 + i * STEP_LENGTH * Math.cos(rad) + side * SIDE_OFFSET * -Math.sin(rad);
        const y = y0 + i * STEP_LENGTH * Math.sin(rad) + side * SIDE_OFFSET * Math.cos(rad);

        return (
          <Animated.View
            key={i}
            style={[
              styles.paw,
              {
                left: x,
                top: y,
                opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0, 0.85] }),
                transform: [
                  // آیکون پنجه رو به بالاست؛ +90 درجه می‌چرخونیم تا رو به جهت حرکت باشه
                  { rotate: `${trail.angle + 90}deg` },
                  { scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }) },
                ],
              },
            ]}
          >
            <Ionicons name="paw" size={trail.size} color={trail.color} />
          </Animated.View>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  paw: {
    position: "absolute",
  },
  // دو تا دایره‌ی بزرگ و محو پشت صفحه، برای حس نرم و پاستلی
  blob: {
    position: "absolute",
    borderRadius: 999,
  },
  blobTop: {
    width: 320,
    height: 320,
    top: -120,
    right: -110,
    backgroundColor: colors.lilacSoft,
    opacity: 0.6,
  },
  blobBottom: {
    width: 280,
    height: 280,
    bottom: -110,
    left: -100,
    backgroundColor: colors.blush,
    opacity: 0.45,
  },
});
